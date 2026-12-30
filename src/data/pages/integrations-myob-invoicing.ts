import type { ContentPageData } from '@/data/pages/types';

export const integrationsMyobInvoicing: ContentPageData = {
  "slug": "invoicing",
  "route": "/integrations/myob/invoicing",
  "title": "MYOB Invoicing for Civil Contractors & Plant Hire | CivDocs",
  "description": "Connect CivDocs to MYOB to push signed plant hire and civil project dockets straight into MYOB draft invoices. Date-range selection, client rate cards and no double billing.",
  "breadcrumb": [
    {
      "name": "CivDocs",
      "href": "/"
    },
    {
      "name": "Integrations",
      "href": "/integrations"
    },
    {
      "name": "MYOB Integration",
      "href": "/integrations/myob"
    },
    {
      "name": "MYOB invoicing from signed civil and plant hire dockets"
    }
  ],
  "h1": "MYOB invoicing from signed civil and plant hire dockets",
  "topAnswer": "For Australian civil contractors and plant hire companies running **MYOB**, **CivDocs** connects your signed site dockets straight to MYOB draft invoices. Instead of retyping every machine hour, attachment, material charge and float fee from paper docket books at the end of the month, pick the client from your MYOB contact list, select the date range, and push a ready-to-check draft straight into MYOB.\n\n[Start your 14 day free trial](/signup) | [See MYOB integration overview](/integrations/myob)",
  "proof": {
    "text": "\"End-of-month invoicing takes 20 minutes, not half a day.\"\n\nHarry, [HLM Earthworks](/case-studies/hlm-earthworks)"
  },
  "screenshot": {
    "src": "/images/pages/features-invoicing-builder.webp",
    "alt": "CivDocs Create Invoice screen showing docket line items ready to sync to MYOB as a draft",
    "caption": "An invoice built from signed dockets, ready to land in MYOB as a draft.",
    "width": 1440,
    "height": 804
  },
  "sections": [
    {
      "id": "how-civdocs-connects-with-myob-for-invoicing",
      "h2": "How CivDocs connects with MYOB for invoicing",
      "body": "1. **Pull your MYOB contact list:** With MYOB connected, select the client straight from your MYOB contacts when building an invoice in CivDocs.\n2. **Pull every billable site item in one click:** Click **Add line item** on a plant hire job or civil project to load all unbilled logbook days, attachments (flat daily or hourly), plant combos, labour pay types, materials and charges, float fees and chargeable EBA or CFMEU allowances.\n3. **Filter by date range and Select all:** Pick a month, week, day or custom range (such as the 1st to the 30th for end-of-month billing) and click **Select all**. Every line includes the docket number in the description.\n4. **Combine line items if needed:** Turn on **Combine line items** to push a bulk total of hours onto the MYOB draft instead of listing every shift on its own line.\n5. **Sync as a draft into MYOB:** Click **Create invoice** to send the draft straight into MYOB. Leave GST and final checks to MYOB, then send the invoice to your client as usual.",
      "screenshot": {
        "src": "/images/pages/integrations.webp",
        "alt": "CivDocs integrations screen for connecting accounting software",
        "caption": "Connecting CivDocs to accounting software for draft invoice sync.",
        "width": 1440,
        "height": 804
      }
    },
    {
      "id": "straight-answer-on-docket-pdf-attachments-in-myob",
      "h2": "Straight answer on docket PDF attachments in MYOB",
      "body": "We prefer to be upfront before you set up: **MYOB does not support docket PDF attachments** on synced draft invoices. CivDocs pushes all of your priced line items and docket numbers into the MYOB draft automatically, and your signed branded day dockets stay stored in CivDocs (and emailed automatically to each job's tagged recipients when signed) so you always have them ready. If you also run Xero or QuickBooks for another entity, CivDocs attaches combined docket PDFs (about 10 dockets each) automatically on both of those platforms."
    },
    {
      "id": "no-double-billing-and-myob-payroll-in-the-same-app",
      "h2": "No double billing and MYOB payroll in the same app",
      "body": "- **No double billing:** Once a docket or charge is pushed to MYOB, CivDocs marks it as invoiced, shows what is still unbilled on the job, and flags any attempt to bill it twice.\n- **MYOB payroll sync included:** The same operator hours and automatic EBA and CFMEU allowances sync straight to [MYOB payroll](/integrations/myob/payroll) as draft timesheets once the supervisor signs off.\n\nChecked by Darcy Wood, founder of CivDocs, on 30 December 2026. MYOB is a trademark of its respective owner; CivDocs connects to MYOB to sync draft invoices and payroll timesheets.\n\nTest MYOB draft invoicing from signed dockets with a [14 day free trial](/signup)."
    }
  ],
  "faqs": [
    {
      "question": "How do CivDocs invoices sync into MYOB?",
      "answer": "Once MYOB is connected, you pick the client from your MYOB contact list inside CivDocs, filter signed dockets, attachments, materials and float fees by date range, click Select all, and click Create invoice. CivDocs pushes the invoice into MYOB as a draft so your office can check tax and send it from MYOB."
    },
    {
      "question": "Does MYOB receive signed docket PDF attachments automatically from CivDocs?",
      "answer": "No. MYOB does not support docket PDF attachments on synced draft invoices. CivDocs still pushes every draft invoice line with the docket number in each line description (or combined bulk hours if you turn on Combine line items), and you can download the signed docket PDFs from CivDocs if a client requests copies."
    },
    {
      "question": "Can CivDocs also sync payroll timesheets to MYOB?",
      "answer": "Yes. Approved hours and automatic EBA and CFMEU allowances from plant hire logbooks and civil timesheets push into MYOB payroll as draft timesheets alongside invoicing."
    },
    {
      "question": "Does CivDocs prevent double billing when syncing invoices to MYOB?",
      "answer": "Yes. Once a logbook day, float fee or material charge is pushed to a MYOB draft invoice, CivDocs marks it as invoiced and flags it if anyone tries to bill it twice."
    }
  ],
  "cta": {
    "h2": "Start your 14 day free trial",
    "body": "Test MYOB draft invoicing from signed dockets with a 14 day free trial."
  },
  "relatedLinks": [
    {
      "href": "/integrations/myob",
      "title": "MYOB integration for civil and plant hire"
    },
    {
      "href": "/integrations/myob/payroll",
      "title": "MYOB payroll sync"
    },
    {
      "href": "/integrations/xero/invoicing",
      "title": "Xero invoicing from dockets"
    },
    {
      "href": "/integrations/quickbooks/invoicing",
      "title": "QuickBooks invoicing from dockets"
    },
    {
      "href": "/best/civil-invoicing-software-australia",
      "title": "Best civil invoicing software in Australia"
    }
  ],
  "dateModified": "2026-12-30",
  "jsonLd": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.civdocs.com.au/#organization",
        "name": "CivDocs",
        "url": "https://www.civdocs.com.au",
        "logo": "https://www.civdocs.com.au/icon.svg",
        "description": "Australian software for civil contractors and plant hire companies: operated hire logbooks, day dockets, prestarts, timesheets, automatic EBA and CFMEU allowances, payroll, invoicing, scheduling, project job costing, and Xero, MYOB and QuickBooks connections.",
        "sameAs": [
          "https://www.linkedin.com/company/civdocs",
          "https://www.instagram.com/civdocs",
          "https://www.facebook.com/p/Civ-Docs-61585458002959/",
          "https://apps.apple.com/au/app/civ-docs/id6756803850",
          "https://play.google.com/store/apps/details?id=com.civdocs.app"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+611300071577",
          "contactType": "customer support",
          "areaServed": "AU"
        }
      },
      {
        "@type": "WebPage",
        "@id": "https://www.civdocs.com.au/integrations/myob/invoicing#webpage",
        "url": "https://www.civdocs.com.au/integrations/myob/invoicing",
        "name": "MYOB Invoicing for Civil Contractors and Plant Hire",
        "description": "Connect CivDocs to MYOB to push signed plant hire and civil project dockets into MYOB draft invoices with date-range selection, client rate cards and no double billing.",
        "inLanguage": "en-AU",
        "isPartOf": {
          "@id": "https://www.civdocs.com.au/#website"
        },
        "about": {
          "@id": "https://www.civdocs.com.au/#organization"
        },
        "datePublished": "2026-12-30",
        "dateModified": "2026-12-30"
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.civdocs.com.au"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "MYOB Integration",
            "item": "https://www.civdocs.com.au/integrations/myob"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "MYOB Invoicing",
            "item": "https://www.civdocs.com.au/integrations/myob/invoicing"
          }
        ]
      },
      {
        "@type": "SoftwareApplication",
        "name": "CivDocs",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "Web, iOS, Android",
        "url": "https://www.civdocs.com.au",
        "provider": {
          "@id": "https://www.civdocs.com.au/#organization"
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How do CivDocs invoices sync into MYOB?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Once MYOB is connected, you pick the client from your MYOB contact list inside CivDocs, filter signed dockets, attachments, materials and float fees by date range, click Select all, and click Create invoice. CivDocs pushes the invoice into MYOB as a draft so your office can check tax and send it from MYOB."
            }
          },
          {
            "@type": "Question",
            "name": "Does MYOB receive signed docket PDF attachments automatically from CivDocs?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. MYOB does not support docket PDF attachments on synced draft invoices. CivDocs still pushes every draft invoice line with the docket number in each line description (or combined bulk hours if you turn on Combine line items), and you can download the signed docket PDFs from CivDocs if a client requests copies."
            }
          },
          {
            "@type": "Question",
            "name": "Can CivDocs also sync payroll timesheets to MYOB?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Approved hours and automatic EBA and CFMEU allowances from plant hire logbooks and civil timesheets push into MYOB payroll as draft timesheets alongside invoicing."
            }
          },
          {
            "@type": "Question",
            "name": "Does CivDocs prevent double billing when syncing invoices to MYOB?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Once a logbook day, float fee or material charge is pushed to a MYOB draft invoice, CivDocs marks it as invoiced and flags it if anyone tries to bill it twice."
            }
          }
        ]
      }
    ]
  }
};
