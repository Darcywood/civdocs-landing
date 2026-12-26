# QuickBooks Invoicing for Civil and Plant Hire: Machine Items and Attached Dockets

CivDocs connects to QuickBooks AU for payroll, plus machine invoice items. Invoices built from the job land in QuickBooks as drafts, with the day dockets attached.

If your books are in QuickBooks, the job of typing machine hours off paper dockets is the part that goes.

## What QuickBooks gets from CivDocs

| What | How it works with QuickBooks |
|---|---|
| Invoices | Land as a draft, so you can make changes there |
| Machine invoice items | Part of what CivDocs connects to QuickBooks AU for |
| Day dockets | Attached to the invoice, combined into PDFs of about 10 dockets each |
| Invoice numbering | Your own prefix and starting number |
| New clients | Created in QuickBooks when they submit the client onboarding form |
| Payroll hours | Signed-off hours land as a draft timesheet |

## From the job to a QuickBooks draft

Invoices are built from what's on the job: logbook days, materials and charges, float fees, the lot. With QuickBooks connected, the contact is picked from your accounting software's contact list.

The steps are short:

1. Click Create invoice on the job, from the jobs list or inside the job.
2. Pick the client contact.
3. Click Add line item.
4. Choose the date range, for example a week or the whole month, and click Select all.
5. Click Create invoice.

The draft then sits in QuickBooks. Check it, change anything that needs changing, and send it from QuickBooks.

## Why attached dockets help with QuickBooks clients

Plant hire clients often want to see the signed docket behind each charge before they pay. When the dockets are attached to the invoice, the client can open them without asking the office to resend anything. The dockets are combined into PDFs of about 10 dockets each, so a month of daily dockets doesn't turn into 20 separate files.

Each invoice line also shows the docket number in its description. A client querying one line can find the matching docket in the attachments quickly.

## Machine hours and machine items

On a plant hire job, the hours come from the logbook. The operator does the prestart, logs the hours and work completed, adds attachments, labour, travel and any materials and charges, and gets the supervisor to sign off. The branded day docket is created from that. When the invoice is built, Add line item pulls through the machines, hours, travel, attachments and the rest.

Rates come from the client. Rates can't be set per job, but client rates override the standard machine rates, so a job linked to a client is charged at that client's rates.

## Payroll in the same QuickBooks account

QuickBooks payroll connects using an API key from the QuickBooks payroll side (Employment Hero). Once the supervisor signs off, hours from the logbook or civil timesheets go to QuickBooks payroll as a draft timesheet. There's also a setting to send hours through even without a sign-off. See [QuickBooks payroll](/integrations/quickbooks/payroll).

## Customers who stopped retyping

[Elev8 Earthworks](/case-studies/elev8-earthworks) used paper docket books before CivDocs. Jackson's headache was typing everything up into Xero by hand and missing statements. The same problem turns up in any office that retypes dockets into accounting software, whichever package it uses.

[Campbell Earthmoving](/case-studies/campbell-earthmoving) used Excel spreadsheets and paper dockets, kept missing items on invoices and struggled with payroll. Payroll and invoicing in CivDocs brought their admin down from around 30 hours a week to 2.

## QuickBooks invoicing checklist

- QuickBooks is connected in CivDocs
- The client exists in QuickBooks so it can be picked from the contact list
- Invoice numbering is set to your own prefix if you want it
- Days in the date range are signed off
- The draft is checked in QuickBooks before it's sent

## Frequently asked questions

### Does CivDocs connect to QuickBooks for invoicing?

Yes. CivDocs connects to QuickBooks AU for payroll, plus machine invoice items. Invoices built from day dockets land in QuickBooks as a draft.

### Are day dockets attached to QuickBooks invoices?

Yes. For Xero and QuickBooks, the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each.

### Can new clients be created in QuickBooks?

Yes. When a client submits the client onboarding form, the client is created in CivDocs and also in Xero, QuickBooks or MYOB.

### Can we use our own invoice numbers in QuickBooks?

Yes. Change the invoice numbering for QuickBooks to your own prefix and starting number under Settings > Organisations > Invoice numbering.

See [CivDocs and QuickBooks](/integrations/quickbooks), [invoicing](/features/invoicing) and [CivDocs integrations](/integrations).
