# Why Float Fees Get Missed When a Machine Changes Jobs

Float fees get missed because a machine move happens in the gap between two jobs. The operator is focused on getting started on the new site, and the office doesn't see the move until much later. The fix is to catch the move at the moment the operator logs hours on the new job, and record the float then.

A missed float is rarely a big argument on the day. It's a quiet loss that shows up weeks later, when the float company's invoice arrives and nobody can tie it to a job. By then it's often easier to wear the cost than to chase the client.

## The timeline of a missed float

Here's how a float usually slips through:

1. A machine finishes on Job A on Thursday.
2. It's floated to Job B on Friday morning.
3. The operator starts on Job B, does the prestart and logs the day.
4. Nobody writes down the float, because it happened before the shift started.
5. The day docket for Job B shows the machine hours but no float.
6. At the end of the month, the invoice for Job B goes out without the float.
7. Weeks later, the float company's bill arrives and nobody knows which job it belongs to.

The float was real work and a real cost. It just never made it into the record.

## Why paper makes it worse

On paper dockets, the float depends on someone remembering. The operator might think the float driver wrote it down. The float driver might think the operator did. The office only sees what's on the dockets that come back, and a float that isn't on any docket doesn't exist as far as invoicing is concerned.

Paper also makes it hard to check. To find missed floats, someone would have to compare where each machine was yesterday with where it is today, across every docket. Nobody has time for that every day.

## Catching the move when hours are logged

CivDocs keeps track of which job each machine was on. When a machine moves between jobs, CivDocs flags it. When the operator logs their hours, a prompt pops up: this machine's moved from this job to this job, do you want to add a float?

That changes the timeline above:

1. The machine moves from Job A to Job B.
2. The operator logs hours on Job B.
3. CivDocs asks if they want to add a float for the move.
4. The operator picks the float shift charge and confirms the jobs.
5. The float goes on that day's docket, creates its own receipt and lands on the job.

The float is recorded by the person who knows it happened, on the day it happened.

## What to check if floats are still being missed

| Check | What to look for |
|---|---|
| Float shift charges | Are they set up, with the right flat rate and any distance rate? |
| Operator prompts | Are operators accepting the float prompt, or dismissing it? |
| Day dockets | Does each machine move show a float on the docket? |
| Jobs | Are floats showing on the job ready to invoice? |
| Float company invoices | Do they match the floats recorded for the same period? |

If operators are dismissing the prompt, it's worth a quick chat about why. Sometimes the float was arranged by the client, and sometimes it was just skipped.

## Monthly missed float check

- List every float company invoice for the month
- Match each line to a float recorded in CivDocs
- Look for machine moves between jobs with no float recorded
- Check waiting time was entered where it applied
- Add any missed floats to the right job before invoicing, if the client agreement allows

## How Fogarty Earthmoving stopped missing floats

[Fogarty Earthmoving](/case-studies/fogarty-earthmoving) moved off a paper docket book. Since moving to CivDocs in March 2026, attachments and float fees are no longer missed, and Morgan can see what each machine is costing on each job while the job is still running.

[Glade Civil](/case-studies/glade-civil) has a similar story with floats and attachments on grader work. CivDocs flags a float fee to the operator when a machine moves site.

## Frequently asked questions

### How does CivDocs know a machine has moved jobs?

CivDocs flags when a machine moves between jobs, and prompts the operator when they log their hours on the new job.

### Can the office add a float if the operator missed it?

Yes. A float shift can be added from the main dashboard with Add float shift, so the office can add one that wasn't recorded on site.

### What if the client arranged the float themselves?

Record the move anyway if you want a history of it, and follow your agreement with the client on whether it's charged.

### Does a missed float affect machine profitability?

Yes. A float that isn't charged is revenue the machine earned but didn't collect, so the machine looks less profitable than it really was, and the float cost still has to be paid.

For more on setting up and charging floats, see [float fees](/features/plant-and-equipment/float-fees) and [invoicing](/features/invoicing).
