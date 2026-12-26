# MYOB Invoicing for Civil and Plant Hire Businesses

Civil and plant hire businesses on MYOB can build invoices in CivDocs from what's logged on the job, and the invoice lands in MYOB as a draft. The one difference from Xero and QuickBooks is that MYOB doesn't support attaching the day dockets to the invoice.

So the retyping goes away, but the dockets themselves need to reach the client another way.

## What goes into MYOB

| Item | In MYOB |
|---|---|
| Invoice built from the job | Lands as a draft |
| Day dockets attached to the invoice | No, MYOB doesn't support it |
| Docket number on each line | Yes, shown in the line description |
| Own invoice numbering | Yes, set in Settings > Organisations |
| Client from the onboarding form | Created in MYOB when the client submits |
| Signed-off payroll hours | Land in MYOB payroll as a draft timesheet |

## Building a MYOB invoice

The invoice builder is the same one used for Xero and QuickBooks. With MYOB connected, you pick the contact from your accounting software's contact list.

1. Open Jobs and click Create invoice on the job.
2. Pick the client contact.
3. Click Add line item to pull up logbook days, materials and charges, float fees and anything else on the job that can be invoiced.
4. Pick the date range and click Select all.
5. Click Create invoice. It syncs to MYOB as a draft.
6. Check it and send it from MYOB.

Because each line shows its docket number, the client's accounts team can still match a line to a docket even though the docket PDFs aren't attached.

## Getting dockets to MYOB clients

Since MYOB doesn't attach dockets, use the day docket emails. Each job has its own list of day docket recipients, and every docket created on that job is emailed to those people automatically, branded with your logo and colours. If the client's accounts contact is on that list, they get each docket at the end of the day and can match it to the invoice when it arrives.

If a docket is voided and redone, the replacement is re-sent with an email explaining which docket it replaces. See [day dockets](/features/logbook/day-dockets) for how recipients work.

## Civil contractors on MYOB

Civil contractors can invoice hourly and day-rate work straight from a project. Turn on invoicing in the project settings, create day dockets on the project as usual, then click Create invoice at the top of Projects. It shows the machine and plant hours, materials and charges ready to invoice, and the invoice goes to MYOB as a draft. This is separate from progress claims. See [invoicing civil projects](/features/invoicing/civil-projects).

## Quarries on MYOB

Quarry admins see, by client, who's been ordering what for the month. At month end they invoice the client from all the loads put in, and Create invoice pushes the invoice straight into MYOB, Xero or QuickBooks for that client, with fuel levies and other charges added if needed. More on [monthly quarry invoicing](/industries/quarries/monthly-invoicing).

## Payroll hours into MYOB

MYOB isn't only for invoices. Signed-off hours from the plant hire logbook or civil contractor timesheets push into MYOB payroll and land as a draft timesheet for the office to check. If the automatic sync goes wrong, an admin can open the employee's logbook in the logbook overview, scroll to the bottom and click the sync button. That works for MYOB, Xero and QuickBooks. See [MYOB payroll](/integrations/myob/payroll).

## Clients and MYOB

Clients can sync with MYOB clients. For a new client, a custom onboarding form can be sent by SMS or email. When the client submits it, the client is created in CivDocs and in MYOB. Changes made later don't sync back and forth, so if you edit a client in one system, update the other as well.

## A month-end checklist for MYOB users

- Check every day for the month is signed off
- Confirm the client's accounts contact is on the job's docket recipient list
- Invoice each job by date range
- Check the draft in MYOB, including docket numbers on the lines
- Send from MYOB

## Frequently asked questions

### Does CivDocs connect to MYOB for invoicing?

Yes. Invoices built from what's logged on the job sync to MYOB as a draft, and the office checks and sends them from MYOB.

### Are day dockets attached to MYOB invoices?

No. MYOB doesn't support attaching dockets. Xero and QuickBooks do attach them, combined into PDFs of about 10 dockets each.

### Can I keep my own invoice numbers in MYOB?

Yes. Set your own prefix and starting number for MYOB under Settings > Organisations > Invoice numbering.

### Do payroll hours go into MYOB too?

Yes. Signed-off hours land in MYOB payroll as a draft timesheet for the office to check.

See [CivDocs and MYOB](/integrations/myob), [invoicing](/features/invoicing) and [CivDocs integrations](/integrations).
