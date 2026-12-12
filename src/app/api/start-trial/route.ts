import { NextResponse } from "next/server";
import { cookies, headers } from "next/headers";
import { createClient } from "@supabase/supabase-js";
import bcrypt from "bcryptjs";
import { sendAdminTrialRequestNotification } from "@/lib/email";
import { isAustralianPhone } from "@/lib/australianPhone";
import {
  SIGNUP_ATTRIBUTION_COOKIE_NAME,
  META_PIXEL_CLICK_COOKIE,
  META_PIXEL_BROWSER_COOKIE,
  GOOGLE_ADS_COOKIE,
  sanitizeAttributionBody,
  classifySignupAcquisitionSource,
  parseAttributionCookie,
  extractHostFromUrl,
} from "@/lib/marketingAttribution";
import {
  TRIAL_PREVIEW_COOKIE,
  TRIAL_VARIANT_COOKIE,
  TRIAL_VISITOR_COOKIE,
  WEBSITE_SIGNUP_VISITOR_COOKIE,
  isTrialVariant,
} from "@/lib/trialExperiment";
import { recordTrialExperimentEvent, recordWebsiteSignupEvent } from "@/lib/recordTrialExperiment";

// Force Node.js runtime for Resend SDK
export const runtime = "nodejs";

// Lazy initialize Supabase to avoid build-time errors
function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error("Supabase environment variables are not set");
  }
  return createClient(url, key);
}

// Valid company types
const VALID_COMPANY_TYPES = ["civil", "plant_hire"] as const;
type CompanyType = (typeof VALID_COMPANY_TYPES)[number];

// Request body interface
interface StartTrialRequest {
  full_name: string;
  email: string;
  company: string;
  plan_type?: string;
  company_type: string;
  password: string;
  phone?: string;
  terms_and_privacy_accepted: boolean;
  org_acknowledgement_accepted: boolean;
  /** Client localStorage snapshot: gclid, fbclid, utm_*, first landing path, etc. */
  signup_attribution?: unknown;
  /** Set by the form. /signup sends "website". The ad pages send "experiment". */
  signup_surface?: unknown;
  /** Variant B quiz does not show the organisation acknowledgement. */
  signup_flow?: unknown;
  /** Honeypot. Real people never fill this. */
  company_website?: string;
}

// Document versions (matching web app)
const TERMS_VERSION = '2.0';
const PRIVACY_VERSION = '1.0';

const BCRYPT_COST = 10;

export async function POST(req: Request) {
  try {
    const requiredEnvVars = {
      NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
      SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
      RESEND_API_KEY: process.env.RESEND_API_KEY,
      FROM_EMAIL: process.env.FROM_EMAIL,
    };

    const missingVars = Object.entries(requiredEnvVars)
      .filter(([, value]) => !value)
      .map(([key]) => key);

    if (missingVars.length > 0) {
      console.error("[Trial Request] Missing environment variables:", missingVars);
      return NextResponse.json(
        {
          success: false,
          error: `Missing required environment variables: ${missingVars.join(", ")}`,
        },
        { status: 500, headers: getCorsHeaders() }
      );
    }

    const body: StartTrialRequest = await req.json();
    const {
      full_name,
      email: rawEmail,
      company,
      company_type,
      password,
      phone,
      terms_and_privacy_accepted,
      org_acknowledgement_accepted,
      signup_attribution: signupAttributionRaw,
      signup_surface: signupSurfaceRaw,
      signup_flow: signupFlowRaw,
      company_website: companyWebsiteRaw,
    } = body;

    if (typeof companyWebsiteRaw === "string" && companyWebsiteRaw.trim()) {
      console.log("[Trial Request] Honeypot filled, ignoring request");
      return NextResponse.json(
        { success: true, ignored: true },
        { status: 200, headers: getCorsHeaders() }
      );
    }

    const cookieStore = await cookies();
    const headerStore = await headers();
    const fromCookie = parseAttributionCookie(cookieStore.get(SIGNUP_ATTRIBUTION_COOKIE_NAME)?.value);
    const fromBody = sanitizeAttributionBody(signupAttributionRaw);

    // Pull Pixel/gtag cookies (set by Meta Pixel and Google gtag on first ad click)
    const fbcCookie = cookieStore.get(META_PIXEL_CLICK_COOKIE)?.value || "";
    const fbpCookie = cookieStore.get(META_PIXEL_BROWSER_COOKIE)?.value || "";
    const gclAwCookie = cookieStore.get(GOOGLE_ADS_COOKIE)?.value || "";

    // Referer of the actual /api/start-trial POST (current page, e.g. /start-trial).
    // If first-touch referrer wasn't stored anywhere, this is the only signal we have.
    const apiReferer = headerStore.get("referer") || "";

    const pixelSignals: Record<string, string> = {};
    if (fbcCookie) pixelSignals._fbc = fbcCookie;
    if (fbpCookie) pixelSignals._fbp = fbpCookie;
    if (gclAwCookie) pixelSignals._gcl_aw = gclAwCookie;

    // Merge precedence: body (live client snapshot) > cookie (server first-touch) > Pixel/gtag cookies
    const merged: Record<string, string> = {
      ...pixelSignals,
      ...fromCookie,
      ...fromBody,
    };

    // Add a fallback referrer_first_host if neither client nor cookie captured one
    if (!merged.referrer_first_host && apiReferer) {
      const host = extractHostFromUrl(apiReferer);
      // Skip self-referrer (the /start-trial page)
      if (host && !host.includes("civdocs.com.au") && !host.includes("localhost")) {
        merged.referrer_first_host = host;
      }
    }

    const attributionSnapshot = sanitizeAttributionBody(merged);
    let refererPath = "";
    try {
      refererPath = apiReferer ? new URL(apiReferer).pathname.replace(/\/$/, "") || "/" : "";
    } catch {
      refererPath = "";
    }
    const websiteSignup =
      refererPath === "/signup" || (!refererPath && signupSurfaceRaw === "website");
    if (!websiteSignup) {
      const trialVariant = cookieStore.get(TRIAL_VARIANT_COOKIE)?.value;
      if (isTrialVariant(trialVariant) && cookieStore.get(TRIAL_PREVIEW_COOKIE)?.value !== "1") {
        attributionSnapshot.trial_variant = trialVariant;
      }
    }
    const signup_acquisition_source = classifySignupAcquisitionSource(attributionSnapshot);

    // ============================================================
    // VALIDATION
    // ============================================================
    if (!isAustralianPhone(phone)) {
      return NextResponse.json(
        { success: false, error: "Enter an Australian phone number, like 0400 123 456." },
        { status: 400, headers: getCorsHeaders() }
      );
    }

    if (!full_name || !rawEmail || !company || !company_type || !password) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields: full_name, email, company, company_type, and password are required",
        },
        { status: 400, headers: getCorsHeaders() }
      );
    }

    // Variant B's quiz does not ask for the organisation acknowledgement.
    const quizSignup = signupFlowRaw === "quiz";
    if (!terms_and_privacy_accepted || (!quizSignup && !org_acknowledgement_accepted)) {
      return NextResponse.json(
        { success: false, error: "You must accept all terms and agreements to continue" },
        { status: 400, headers: getCorsHeaders() }
      );
    }

    const email = rawEmail.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Invalid email format" },
        { status: 400, headers: getCorsHeaders() }
      );
    }

    if (!VALID_COMPANY_TYPES.includes(company_type as CompanyType)) {
      return NextResponse.json(
        {
          success: false,
          error: `Invalid company_type. Must be one of: ${VALID_COMPANY_TYPES.join(", ")}`,
        },
        { status: 400, headers: getCorsHeaders() }
      );
    }

    const supabase = getSupabase();

    // ============================================================
    // EXISTING ACCOUNT OR REQUEST
    // ============================================================
    const { data: existingProfile, error: profileLookupError } = await supabase
      .from("profiles")
      .select("id")
      .ilike("email", escapeLikePattern(email))
      .limit(1)
      .maybeSingle();

    if (profileLookupError) {
      console.error("[Trial Request] Profile lookup error:", profileLookupError);
    } else if (existingProfile) {
      return NextResponse.json(
        {
          success: false,
          error: "An account with this email address already exists. Please log in instead.",
        },
        { status: 409, headers: getCorsHeaders() }
      );
    }

    const { data: existingRequest, error: requestLookupError } = await supabase
      .from("trial_requests")
      .select("id")
      .ilike("email", escapeLikePattern(email))
      .in("status", ["pending", "denied"])
      .limit(1)
      .maybeSingle();

    if (requestLookupError) {
      console.error("[Trial Request] Request lookup error:", requestLookupError);
    } else if (existingRequest) {
      return NextResponse.json(
        { ok: true, success: true, alreadyRequested: true },
        { status: 200, headers: getCorsHeaders() }
      );
    }

    // ============================================================
    // SAVE THE REQUEST
    // ============================================================
    const formLabel =
      signupFlowRaw === "quiz"
        ? "Variant B"
        : websiteSignup
          ? "Normal form"
          : attributionSnapshot.trial_variant === "b"
            ? "Variant B"
            : "Variant A";

    const passwordHash = await bcrypt.hash(password, BCRYPT_COST);

    const { data: trialRequest, error: insertError } = await supabase
      .from("trial_requests")
      .insert({
        full_name: full_name.trim(),
        email,
        phone: phone || null,
        company: company.trim(),
        company_type,
        password_hash: passwordHash,
        form_label: formLabel,
        signup_flow: typeof signupFlowRaw === "string" ? signupFlowRaw : null,
        signup_acquisition_source,
        signup_attribution: attributionSnapshot,
        terms_version: TERMS_VERSION,
        privacy_version: PRIVACY_VERSION,
        org_acknowledgement_accepted: Boolean(org_acknowledgement_accepted),
        experiment_visitor_id:
          cookieStore.get(websiteSignup ? WEBSITE_SIGNUP_VISITOR_COOKIE : TRIAL_VISITOR_COOKIE)?.value || null,
      })
      .select("id")
      .single();

    if (insertError || !trialRequest) {
      // Two submits at once hit the one-open-request-per-email index.
      if (insertError?.code === "23505") {
        return NextResponse.json(
          { ok: true, success: true, alreadyRequested: true },
          { status: 200, headers: getCorsHeaders() }
        );
      }
      console.error("[Trial Request] Insert error:", insertError);
      return NextResponse.json(
        { success: false, error: "We couldn't save your request. Please try again." },
        { status: 500, headers: getCorsHeaders() }
      );
    }

    try {
      await sendAdminTrialRequestNotification({
        email,
        fullName: full_name,
        company,
        companyType: company_type,
        phone: phone || undefined,
        signupAcquisitionSource: signup_acquisition_source,
        formLabel,
        machines: attributionSnapshot.quiz_machines,
        employees: attributionSnapshot.quiz_employees,
      });
    } catch (emailError) {
      console.error("[Trial Request] Failed to send admin notification:", emailError);
    }

    if (websiteSignup) await recordWebsiteSignupEvent("trial_signup", null);
    else await recordTrialExperimentEvent("trial_signup", null);

    console.log(`[Trial Request] Saved request ${trialRequest.id} (${formLabel}, ${signup_acquisition_source})`);

    return NextResponse.json(
      {
        ok: true,
        success: true,
        message: "Trial requested",
        requestId: trialRequest.id,
      },
      { status: 201, headers: getCorsHeaders() }
    );
  } catch (err) {
    console.error("[Trial Request] Unexpected error:", err);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred. Please try again." },
      { status: 500, headers: getCorsHeaders() }
    );
  }
}

/** ilike treats % and _ as wildcards, and emails can contain _. */
function escapeLikePattern(value: string) {
  return value.replace(/[\\%_]/g, (char) => `\\${char}`);
}

function getCorsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

export async function OPTIONS() {
  return NextResponse.json({}, { status: 200, headers: getCorsHeaders() });
}
