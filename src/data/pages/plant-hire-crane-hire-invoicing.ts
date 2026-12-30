import type { ContentPageData } from '@/data/pages/types';

export const plantHireCraneHireInvoicing: ContentPageData = {
  "slug": "crane-hire-invoicing",
  "route": "/plant-hire/crane-hire-invoicing",
  "title": "Crane Hire Invoicing Software Australia | CivDocs",
  "description": "Turn signed crane hire dockets into draft invoices in Xero, MYOB or QuickBooks in minutes. Date-range billing, client rate cards, float and allowance charge-backs, and automatic docket PDF attachments for Xero and QuickBooks.",
  "breadcrumb": [
    {
      "name": "CivDocs",
      "href": "/"
    },
    {
      "name": "Plant hire",
      "href": "/plant-hire"
    },
    {
      "name": "Crane hire invoicing from signed dockets in minutes"
    }
  ],
  "h1": "Crane hire invoicing from signed dockets in minutes",
  "topAnswer": "**CivDocs** turns approved [crane hire dockets](/plant-hire/crane-hire-dockets) into draft invoices in **Xero**, **MYOB** or **QuickBooks** without manual re-keying. Filter by client, job or date range, select all unbilled shifts, combine line items if your client wants a clean summary, and push the draft invoice with purchase order details already attached.",
  "proof": {
    "text": "\"End-of-month invoicing takes 20 minutes, not half a day.\"",
    "attribution": "Harry, HLM Earthworks"
  },
  "screenshot": {
    "src": "/images/pages/features-invoicing-builder.webp",
    "alt": "CivDocs invoice builder pulling signed day dockets into a draft invoice",
    "caption": "Building a CivDocs invoice from signed day dockets.",
    "width": 1440,
    "height": 804
  },
  "sections": [
    {
      "id": "where-crane-hire-billing-leaks-cash",
      "h2": "Where crane hire billing leaks cash",
      "body": "Re-typing paper dockets into accounting software at the end of the week or month costs more than admin time:\n\n- **Forgotten extras:** Attachments, gear combos, float charges and chargeable EBA travel allowances get missed when someone re-enters dockets by hand.\n- **Double-billing or missed dockets:** Without a live queue of unbilled dockets, shifts slip through the cracks or get invoiced twice.\n- **Delayed payments:** Clients hold invoices back while their accounts team asks for copies of the signed day dockets."
    },
    {
      "id": "how-civdocs-handles-crane-hire-invoicing",
      "h2": "How CivDocs handles crane hire invoicing",
      "body": "### 1. Client-specific crane and gear rate cards\n\nStore hourly or daily hire rates per client for every crane, support truck, attachment and plant combo. When an operator logs a shift, CivDocs applies the right rate automatically.\n\n### 2. Date-range selection and Combine line items\n\nOpen Invoicing, filter by client, job or date range, and click **Select all**. Add the client's PO number, use **Combine line items** when a multi-day lift needs rolled-up totals, and review every hour, attachment, float and chargeable allowance on one screen.\n\n### 3. Push draft invoices straight to Xero, MYOB or QuickBooks\n\nSend draft invoices straight to your accounting software with one click. CivDocs locks billed dockets so you never double-bill a shift. For **Xero** and **QuickBooks**, CivDocs automatically attaches the combined PDF of signed day dockets to the draft invoice. **MYOB** does not support docket PDF attachments, so CivDocs sends the draft invoice lines to MYOB without PDF attachments.\n\n### 4. Track real profit per crane\n\nEvery invoiced shift feeds back into **Earnings and upkeep** under **Plant > Machines**, comparing each crane's billed revenue against its planned servicing and breakdown repair costs.",
      "screenshot": {
        "src": "/images/pages/wave2-machine-profitability.webp",
        "alt": "CivDocs Earnings and upkeep showing revenue, costs and net profit for one machine",
        "caption": "Earnings and upkeep for one machine in CivDocs.",
        "width": 1440,
        "height": 804
      }
    }
  ],
  "faqs": [
    {
      "question": "How fast is crane hire invoicing in CivDocs?",
      "answer": "Filter unbilled dockets by client, job or date range, click Select all, optionally combine matching line items and add a purchase order number, then push the draft invoice straight to Xero, MYOB or QuickBooks."
    },
    {
      "question": "Does CivDocs attach signed crane docket PDFs to invoices?",
      "answer": "Yes for Xero and QuickBooks, where CivDocs automatically attaches the combined PDF of signed day dockets for that billing period to the draft invoice. MYOB does not support docket PDF attachments, so CivDocs syncs the draft invoice lines to MYOB without PDF attachments."
    },
    {
      "question": "Can CivDocs stop us accidentally double-billing a crane docket?",
      "answer": "Yes. Once a docket is included in a pushed invoice, CivDocs marks it as billed so it cannot be selected and invoiced twice."
    },
    {
      "question": "Can we invoice attachments, floats and chargeable EBA allowances alongside crane hours?",
      "answer": "Yes. Client-specific rate cards cover hourly or daily crane rates, attachments, plant combos, float charges and chargeable EBA or travel allowances, pulling every line item onto the draft invoice automatically."
    }
  ],
  "cta": {
    "h2": "Start your 14 day free trial",
    "body": "Start a 14 day free trial and run your next crane hire job in CivDocs. Or book a call and we will walk you through it."
  },
  "relatedLinks": [
    {
      "href": "/plant-hire/crane-hire-software",
      "title": "Crane hire software for Australian fleets"
    },
    {
      "href": "/plant-hire/crane-hire-dockets",
      "title": "Crane hire dockets app"
    },
    {
      "href": "/plant-hire/end-of-month-invoicing",
      "title": "End-of-month plant hire invoicing"
    },
    {
      "href": "/plant-hire/machine-profit",
      "title": "Machine profit tracking"
    },
    {
      "href": "/best/crane-hire-software-australia",
      "title": "Best crane hire software in Australia"
    }
  ],
  "dateModified": "2026-12-29",
  "jsonLd": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.civdocs.com.au/#organization",
        "name": "CivDocs",
        "url": "https://www.civdocs.com.au",
        "logo": "https://www.civdocs.com.au/icon.svg",
        "description": "Australian software for civil contractors, crane hire and plant hire companies: operated hire logbooks, day dockets, prestarts, timesheets, automatic EBA and CFMEU allowances, payroll, invoicing, scheduling, and Xero, MYOB and QuickBooks connections.",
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
        "@id": "https://www.civdocs.com.au/plant-hire/crane-hire-invoicing#webpage",
        "url": "https://www.civdocs.com.au/plant-hire/crane-hire-invoicing",
        "name": "Crane Hire Invoicing Software",
        "description": "Crane hire invoicing software for Australia syncing signed dockets, attachments, floats and chargeable allowances straight to Xero, MYOB and QuickBooks.",
        "inLanguage": "en-AU",
        "datePublished": "2026-12-29",
        "dateModified": "2026-12-29",
        "isPartOf": {
          "@id": "https://www.civdocs.com.au/#organization"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.civdocs.com.au/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Plant Hire",
            "item": "https://www.civdocs.com.au/plant-hire"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Crane Hire Software",
            "item": "https://www.civdocs.com.au/plant-hire/crane-hire-software"
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Crane Hire Invoicing",
            "item": "https://www.civdocs.com.au/plant-hire/crane-hire-invoicing"
          }
        ]
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://www.civdocs.com.au/#software",
        "name": "CivDocs",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "Web, iOS, Android",
        "url": "https://www.civdocs.com.au",
        "offers": {
          "@type": "Offer",
          "priceCurrency": "AUD",
          "description": "14 day free trial, then custom pricing based on crew and fleet size."
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How fast is crane hire invoicing in CivDocs?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Filter unbilled dockets by client, job or date range, click Select all, optionally combine matching line items and add a purchase order number, then push the draft invoice straight to Xero, MYOB or QuickBooks."
            }
          },
          {
            "@type": "Question",
            "name": "Does CivDocs attach signed crane docket PDFs to invoices?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes for Xero and QuickBooks, where CivDocs automatically attaches the combined PDF of signed day dockets for that billing period to the draft invoice. MYOB does not support docket PDF attachments, so CivDocs syncs the draft invoice lines to MYOB without PDF attachments."
            }
          },
          {
            "@type": "Question",
            "name": "Can CivDocs stop us accidentally double-billing a crane docket?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Once a docket is included in a pushed invoice, CivDocs marks it as billed so it cannot be selected and invoiced twice."
            }
          },
          {
            "@type": "Question",
            "name": "Can we invoice attachments, floats and chargeable EBA allowances alongside crane hours?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Client-specific rate cards cover hourly or daily crane rates, attachments, plant combos, float charges and chargeable EBA or travel allowances, pulling every line item onto the draft invoice automatically."
            }
          }
        ]
      }
    ]
  }
};
