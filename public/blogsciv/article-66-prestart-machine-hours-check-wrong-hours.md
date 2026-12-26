# Catching Wrong Machine Hours Entered on a Prestart

Machine hours go in on step 1 of the prestart. CivDocs checks them against the last prestart for that machine, and if they go backwards or jump way up, a pop-up asks the operator if they're sure they want to overwrite it.

A wrong hour reading can throw out service timing and machine records. If the number is too low, a service can look further away than it is. If it's far too high, the machine can look overdue when it isn't.

## Where the hours are entered

The prestart is a 3-step checklist, and it has to be done in one go.

| Step | What happens |
|---|---|
| 1. Details | Name and company are filled in. The operator picks the machine and the job, then enters machine hours |
| 2. Checklist | About 19 items, each marked OK, N/A or Fault, with a photo or note on any item |
| 3. Sign off | Name and signature are filled in |

The check happens on step 1, before the operator moves on to the checklist.

## Common ways hours go wrong

Most wrong readings come down to a few simple mistakes:

- a digit missed, so 4,215 becomes 421
- an extra digit, so 4,215 becomes 42,150
- two digits swapped, like 4,215 entered as 4,251
- the wrong machine picked from the fleet list
- a reading taken from the wrong display on a machine with more than one

The check catches the ones that go backwards or jump way up. A small swap, like 4,215 to 4,251, might not trigger it, so it's still worth operators reading the display carefully.

## What the operator sees

If the hours go backwards or jump way up compared with the last prestart for that machine, a pop-up asks if they're sure they want to overwrite it. The operator can go back and fix the number, or confirm it if it's right.

Sometimes a big jump is real, for example after a long stretch of double shifts, or a reading that's right but was missed for a few days. The pop-up is a check, not a block.

## Photos of the reading

The Require machine photos toggle in Plant and equipment settings makes operators take photos of the machine, such as the hour reading, before they can finish the checklist step. The photos are included on the prestart report, so if a reading is queried later, there's a picture to check it against.

## Where hours show afterwards

Each machine's page in [plant and equipment](/features/plant-and-equipment) shows its prestart history, faults, service reminders and hours. That's where an admin can look if a reading seems off.

Hours also matter for servicing. [Service reminders](/features/plant-and-equipment/service-reminders) are based on machine hours, and can be set to email the mechanic before a machine is due, for example 100 hours out. A wrong reading can make that reminder come at the wrong time.

## Fixing a wrong reading after the fact

If a wrong reading gets through, check the machine's prestart history to see where it changed. If the operator took a photo of the reading, compare it with what was entered. Then correct the record so the next service reminder is based on the right hours.

## Hours and the job

The prestart also locks that machine's hourly rate to the job. When the operator logs their hours for the day, the cost goes to that job. On projects, it goes onto the project at the day rate or whatever rate the supervisor and admin set.

## Customers who log prestarts daily

[HLM Earthworks](/case-studies/hlm-earthworks) ran on paper logbooks before CivDocs. In the last 90 days the team logged 220 prestarts, with machine hours entered on each one.

[JAL Civil Earthworks](/case-studies/jal-civil-earthworks) moved off paper morning prestarts in January 2026 and has logged 848 prestarts since.

## A quick check for admins

- Look at each machine's hours on its page once a week
- Check for readings that don't match the machine's usual daily hours
- Compare photos of the reading where machine photos are required
- Check service reminders line up with the hours shown
- Ask operators to read the display twice before tapping Next

## Frequently asked questions

### Where do operators enter machine hours in CivDocs?

On step 1 of the prestart, after picking the machine and the job.

### What happens if the hours go backwards?

A pop-up asks the operator if they're sure they want to overwrite it. The same happens if the hours jump way up.

### Can operators add a photo of the hour reading?

Yes. The Require machine photos toggle makes operators take photos of the machine, such as the hour reading, and the photos go on the prestart report.

### Why do wrong machine hours matter?

Machine hours are used for service reminders and machine records, so a wrong reading can throw out when a service looks due.
