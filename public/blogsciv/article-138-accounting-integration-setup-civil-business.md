# What to Check Before Connecting Xero, MYOB or QuickBooks to CivDocs

Before connecting Xero, MYOB or QuickBooks, check which software you use, who your payroll employees are and how you pay overtime.

A bit of checking before connecting makes the first invoices and payroll runs easier.

## What each connection does

| Integration | What it does with CivDocs |
|---|---|
| Xero | Invoicing and payroll |
| QuickBooks AU | Payroll, plus machine invoice items |
| MYOB | Invoicing and payroll |

## Checklist before connecting

1. **Confirm your accounting software.** Xero, MYOB or QuickBooks AU.
2. **List payroll employees.** You'll map each CivDocs employee to their payroll employee.
3. **List pay rates.** You'll pick what each person gets paid, including overtime.
4. **Write down overtime rules.** Daily or weekly, and when time and a half and double time start.
5. **Decide on supervisor sign-off.** It's on by default before payroll, and can be turned off.
6. **Check invoice numbering.** Set your own prefix and starting number if needed.
7. **Bring clients across.** From Xero, or by CSV upload.
8. **Check docket attachments.** Xero and QuickBooks attach dockets, MYOB doesn't.

## Connecting payroll

| Payroll | How it connects |
|---|---|
| Xero | Press Connect to Xero, then set up payroll |
| QuickBooks | Uses an API key from the QuickBooks payroll side (Employment Hero) |
| MYOB | Payroll sync is live, the same as Xero and QuickBooks |

## Employee mapping and pay rates

Once connected you see your full list of payroll employees. Map each CivDocs employee to their payroll employee. Then pick from the dropdown what each person gets paid, including overtime, and it's saved.

## Overtime

Set daily or weekly rules with sliders for time and a half and double time. Set it up however your company works, and check it against your agreements.

## Sign-off before payroll

Supervisor sign-off is on by default, so hours need a supervisor's sign-off before they go to payroll. Turn it off in Settings > Organisations to send hours to payroll straight away.

## Differences between the three

| | Xero | MYOB | QuickBooks |
|---|---|---|---|
| Invoices land as a draft | Yes | Yes | Yes |
| Day dockets attached | Yes | No | Yes |
| Signed-off hours as draft timesheet | Yes | Yes | Yes |
| Client's PO number on the invoice | Yes | Only confirmed for Xero | Only confirmed for Xero |
| Purchase orders pushed | Yes | Not confirmed | Not confirmed |

## Leave

Approved leave isn't pushed into Xero, MYOB or QuickBooks as a leave request. Plan to record leave in payroll yourself.

## After connecting

Run one invoice and one payroll week, then check the drafts in your accounting software against the site records. If payroll hours don't sync, use the sync button at the bottom of the employee's logbook.

## Who should be involved

Connecting accounting software often involves the owner, the office admin and the bookkeeper. Getting them together before connecting helps, because the bookkeeper knows the payroll employees, pay rates and invoice numbering.

## Testing with one week

After connecting, run one payroll week and one invoice. Check the drafts in the accounting software against the site records. Fix any mapping or rate issues before the next run.

## Employee onboarding and Xero

Employee onboarding can create the employee in CivDocs and Xero when the admin approves it. QuickBooks and MYOB are coming for employee onboarding.

## Allowances from Xero

Allowances also pull in from Xero, so allowances set up there can be used in CivDocs.

## Clients and one-way changes

Clients can be brought across from Xero, or uploaded by CSV. Changes don't sync back and forth, so if a client's details change in one system, update the other too. Knowing this before connecting avoids surprises later.

## Purchase orders

Purchase orders raised in CivDocs push into Xero. Pushing POs into MYOB or QuickBooks isn't confirmed, so if you use those and want POs in your accounting software, ask CivDocs first.

## Docket attachments

For Xero and QuickBooks, day dockets are attached to the invoice, combined into PDFs of about 10 dockets each. MYOB doesn't support attaching dockets, so MYOB users should make sure clients get their dockets by email.

## Security basics

2FA is mandatory for admin accounts in CivDocs, and each company's data is isolated at the database level. Admin accounts are the ones that connect accounting software, so keep admin access to the people who need it.

## Frequently asked questions

### Which accounting software does CivDocs connect to?

Xero, MYOB and QuickBooks. Xero and MYOB cover invoicing and payroll, and QuickBooks AU covers payroll plus machine invoice items.

### How does QuickBooks payroll connect?

It uses an API key from the QuickBooks payroll side (Employment Hero).

### Do all three attach day dockets to invoices?

No. Xero and QuickBooks attach them, and MYOB doesn't support it.

### Is supervisor sign-off required before payroll?

By default, yes. It can be turned off in Settings > Organisations.

See [CivDocs integrations](/integrations), [CivDocs and Xero](/integrations/xero) and [payroll](/features/payroll).
