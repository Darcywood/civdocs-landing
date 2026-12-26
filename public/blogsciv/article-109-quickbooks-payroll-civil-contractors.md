# Sending Signed-Off Hours to QuickBooks Payroll for Civil Contractors

Civil contractors send signed-off hours to QuickBooks payroll through CivDocs. Once a supervisor signs off, the hours land in QuickBooks payroll as a draft timesheet.

The connection uses an API key from the QuickBooks payroll side, and that is the main setup difference from the Xero connection.

## Connecting QuickBooks payroll

QuickBooks payroll is live in CivDocs. To sync CivDocs payroll with QuickBooks payroll, CivDocs uses an API key from the QuickBooks payroll side (Employment Hero). Once that's connected, the rest of the setup follows the same pattern as the other payroll connections: map employees, pick pay rates and set overtime rules.

| Setup item | What to do |
|---|---|
| Connection | Use the API key from the QuickBooks payroll side (Employment Hero) |
| Employee mapping | Map each CivDocs employee to their payroll employee |
| Pay rates | Pick what each person gets paid, including overtime |
| Overtime | Set daily or weekly rules with the time and a half and double time sliders |

## Which hours go across

Hours come from the plant hire logbook or civil contractor timesheets. Once the supervisor signs off, the hours are sent to QuickBooks payroll. There's also a setting to send hours through even without a sign-off, for businesses that don't want sign-off in the payroll flow.

Civil crews submit timesheets as a full week. They tap Submit for approval and pick any admin or supervisor. That person sees the request on their dashboard, taps View PDF, checks it and signs off, or rejects it with notes.

## What the office sees in QuickBooks

The hours land as a draft timesheet for the office to check. That gives payroll a chance to look over the week before it's processed, rather than hours going straight through without anyone seeing them.

## If the sync to QuickBooks payroll goes wrong

If anything goes wrong with the automatic sync, an admin can open the employee's logbook in the logbook overview, scroll to the bottom and click the sync button, which pushes all the hours through. This works for QuickBooks, Xero and MYOB.

## Leave

Approved leave isn't pushed into QuickBooks payroll as a leave request. It shows on the employee's timesheet in CivDocs and blocks them from being scheduled.

## Invoices in the same QuickBooks account

QuickBooks also takes invoices from CivDocs. Invoices built from day dockets land as a draft, and the day dockets are attached, combined into PDFs of about 10 dockets each. So a business on QuickBooks can have both the payroll hours and the invoices coming from the same site records. See [CivDocs and QuickBooks](/integrations/quickbooks).

## Two customers and admin time

[Campbell Earthmoving](/case-studies/campbell-earthmoving) struggled with payroll before CivDocs, using Excel spreadsheets and paper dockets. Payroll and invoicing brought their admin from around 30 hours a week down to 2.

[Elev8 Earthworks](/case-studies/elev8-earthworks) was typing everything into Xero by hand from paper docket books. Since May 2026, Elev8 has logged 156 dockets, 164 prestarts and 160 timesheets in CivDocs, and the records flow through without being typed up again.

## A weekly QuickBooks payroll routine

1. Check that every crew member has submitted their week or logged their days.
2. Make sure supervisors have signed off.
3. Look for days flagged with no data in the logbook overview.
4. Check the draft timesheets in QuickBooks payroll.
5. If hours are missing, use the sync button at the bottom of the employee's logbook.

## Mapping employees before the first run

Once payroll is connected, map each CivDocs employee to their payroll employee. If someone is missed, their hours won't land against the right person. Check the mapping when a new starter joins, too.

## Checking the first draft

After the first signed-off week, open the draft timesheets in QuickBooks payroll and compare them with the signed hours in CivDocs. Look at overtime, allowances and any night shift hours. Fixing setup issues after the first week is easier than finding them months later.

## Frequently asked questions

### How is CivDocs connected to QuickBooks payroll?

CivDocs uses an API key from the QuickBooks payroll side (Employment Hero) to sync CivDocs payroll with QuickBooks payroll.

### When do hours go to QuickBooks payroll?

Once the supervisor signs off. There's also a setting to send hours through even without a sign-off.

### Do hours land in QuickBooks payroll as a draft?

Yes. QuickBooks payroll receives them as a draft timesheet that the office can check first.

### What if the automatic sync to QuickBooks payroll goes wrong?

An admin can open the employee's logbook in the logbook overview, scroll to the bottom and click the sync button, which pushes all the hours through.

See [QuickBooks payroll](/integrations/quickbooks/payroll), [payroll](/features/payroll) and [timesheets and leave](/features/timesheets-and-leave).
