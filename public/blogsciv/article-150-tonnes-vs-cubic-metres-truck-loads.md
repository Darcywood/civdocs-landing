# Recording Truck Loads in Tonnes or Cubic Metres

Truck loads in CivDocs can be recorded in tonnes or cubic metres, and custom trucks convert between the two using each material's conversion.

That matters because quarries often sell by the tonne, while a truck's capacity is easier to describe by volume. CivDocs lets you work in either unit and keeps the conversion tied to the material.

## Why the unit matters

A truck body holds a certain volume, but the weight of that volume depends on what's in it. A load of rock weighs more than the same volume of topsoil or mulch. If someone treats every cubic metre as the same weight, the tonnes on the record will be wrong.

So the conversion between cubic metres and tonnes needs to be set for each material type, on each site.

## How loads are recorded

Every load, tap Add load on the truck's number plate. Each load records tonnes or cubic metres and is time stamped. The docket can be attached as a time-stamped photo.

## Custom trucks and capacity

Admins and supervisors set up custom trucks, for example a truck and trailer or a Moxie that carries a set amount. Truck capacity is set in cubic metres.

| Setting | How it works |
|---|---|
| Truck capacity | Set in cubic metres |
| Material conversion | On each site, pick the conversion between cubic metres and tonnes for each material type |
| Linked materials | A custom truck can be linked to a material on the job, so CivDocs knows how much that truck carts on every load |

Custom trucks can be set up in Settings > Loads, Settings > Materials and Charges (plant hire view mode), Plant > Machines > Trucks, or as custom quarry trucks. Your own trucks have their capacity in cubic metres set under Plant > Trucks.

## Where the conversion is used

On plant hire jobs, such as cut and fill charged per metre, every load is calculated automatically from the truck's capacity and the job's rate, and put onto the job as a charge under materials and charges. It's pulled into the master day docket and is ready to invoice at the end of the month.

On civil projects, each load lands on the project scope as a cost, especially when the docket is attached, and comes off the quantity still to come in. If the ordered quantity is in tonnes, such as 1,000 tonne of rock, the loads coming off it need to be in tonnes too.

## Tonnes on quarry dockets

Quarries running CivDocs put the exact tonnes on each quarry docket. Tonnes are typed in by hand, or can come off the weighbridge, and the tonnes are how the charge is worked out. So a quarry docket is a tonne record, which is handy when a contractor later checks the quarry invoice against the dockets photographed on site.

## The end-of-day export

At the end of the day, the PDF or CSV export lists each truck's number plate as a header, with all its loads and the total tonnes underneath. Everything is time stamped.

## Jovex Group and load tracking

[Jovex Group](/case-studies/jovex-group) uses CivDocs for truck load tracking, prestarts, logbooks, invoicing, and materials and charges. Each load in truck tracking records tonnes or cubic metres and is time stamped. Nikola says: "I can actually see how many loads my trucks are doing, and invoicing off it is straightforward now."

## Setup checklist for units

- Decide whether each site records loads in tonnes or cubic metres
- Set each custom truck's capacity in cubic metres
- Pick the conversion between cubic metres and tonnes for each material on the site
- Link custom trucks to a material on the job where it helps
- Check the ordered quantity on a project scope uses the same unit as the loads
- Review the end-of-day export to confirm total tonnes look right

## Changing materials during the day

Materials can be changed at any time. If the crew switches from rock to fill, the material changes, and so does the conversion that applies to that material on the site.

## Frequently asked questions

### Can truck loads be recorded in tonnes or cubic metres?

Yes. Whichever unit is used, the load is recorded with a time stamp.

### How is a custom truck's capacity set?

Truck capacity is set in cubic metres, and on each site you pick the conversion between cubic metres and tonnes for each material type.

### Why is the conversion set for each material?

Because different materials weigh different amounts for the same volume, so each material type has its own conversion on the site.

### What unit does the end-of-day export total?

The export shows each truck's loads with the total tonnes underneath.

For the module itself, see [truck tracking](/features/truck-tracking). Project costs are covered on [civil contractor job cost tracking](/civil-contractors/job-cost-tracking), and Riley's story is in the [RMF Concreting & Earthworks case study](/case-studies/rmf-concreting-earthworks).

To estimate how many loads a volume needs, use the free [truck loads calculator](/free-tools/calculators/truck-loads).
