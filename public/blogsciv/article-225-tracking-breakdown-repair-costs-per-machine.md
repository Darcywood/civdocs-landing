# Tracking Breakdown Repair Costs for Each Machine

Track breakdown repair costs for each machine in CivDocs maintenance, kept separate from planned services.

The repair record holds the parts, labour and other costs, and the invoice or receipt.

A planned service is expected. A breakdown isn't, and the cost often ends up on a supplier invoice that nobody ties back to the machine.

## Maintenance is separate from service history

[Service history](/features/plant-and-equipment/service-history) is the timeline of planned services, such as the 250 hr and 500 hr service. [Maintenance](/features/plant-and-equipment/maintenance) is for breakdown repairs, plus expendables like fuel and cutting edges.

Keeping them apart means the service timeline stays a record of scheduled servicing, and a blown hose or a set of tyres doesn't get mixed in with it.

| | Service history | Maintenance |
|---|---|---|
| What it records | Planned services and completed work | Breakdown repairs and expendables |
| How it looks | A timeline by hours, from 0 hrs | A list of repair records, plus an Expendables tab |

## What goes on a breakdown repair

Open a machine, go to Maintenance and click Add record. The machine hours are filled in from the machine's current hours, and you can change them.

| Field | What it's for |
|---|---|
| Description | What was done, for example injectors replaced |
| Date | The date of the repair |
| Machine hours | The machine hours at the time of the repair |
| Service provider | Who did the work, for example Hartwigs |
| Service person | The person who did the work (optional) |
| Invoice number | The invoice for the repair |
| Parts cost, labour cost, other | All optional. Use Other when an invoice total has no parts and labour split |
| Invoice / receipt | Attach the invoice or receipt (optional) |

## How to log a breakdown repair

1. Open the machine and go to Maintenance.
2. Click Add record.
3. Enter the description, date, machine hours, service provider, service person and invoice number.
4. Enter the parts, labour or other costs, and attach the invoice or receipt if you have it.
5. Click Add record.

Admins and mechanics can add maintenance records.

## When the invoice doesn't split parts and labour

Some repair invoices only show a total. Use the Other cost field for that. The repair still has its cost on the machine, even when the invoice doesn't split parts and labour.

## Prestart faults and the repair record

A fault marked on a [prestart](/features/prestarts) alerts the mechanic and stays on the dashboard until it's fixed. Prestart faults aren't linked to maintenance records. So if you want the repair and its cost on record, add a maintenance record for it once the work is done.

That extra step matters when the same problem keeps coming back. The fault tells you it was reported. The maintenance record tells you what was done, who did it and what it cost.

## Repair costs and machine profit

Service, repair and expendable costs all go into the machine's Earnings and upkeep. Pick a time frame and you can see what the machine earned against what it cost to keep running, including breakdowns. See [machine profitability](/features/plant-and-equipment/machine-profitability).

A machine that earns well can still lose money if breakdowns keep adding up. Recording each repair is what lets that show.

## Trucks and light vehicles

Trucks and light vehicles have maintenance as well as machines. See [trucks and trailers](/features/plant-and-equipment/trucks-and-trailers) and [light vehicles](/features/plant-and-equipment/light-vehicles).

## JAL Civil Earthworks

[JAL Civil Earthworks](/case-studies/jal-civil-earthworks) has used CivDocs since January 2026 for digital prestarts, day dockets and the service and maintenance history on each machine. The team has 4 machines in CivDocs, so each machine builds up its own record of servicing and repairs.

## Frequently asked questions

### What counts as maintenance in CivDocs?

Breakdown repairs: unscheduled corrective work such as failed components, tyres and electrical faults. Scheduled services stay in service history.

### What if a repair invoice doesn't split parts and labour?

Use the Other cost field. It's there for when an invoice total has no parts and labour split.

### Are prestart faults linked to maintenance records?

No. A fault alerts the mechanic and stays on the dashboard until it's fixed. Add a maintenance record if you want the repair and its cost on record.

### Do repair costs count towards machine profitability?

Yes. Service, repair and expendable costs all go into the machine's Earnings and upkeep.

See [maintenance](/features/plant-and-equipment/maintenance), [plant fault reporting](/features/prestarts/fault-reporting) and [a simple workflow from a prestart fault to a completed repair](/blog/fault-to-repair-workflow-mechanic).
