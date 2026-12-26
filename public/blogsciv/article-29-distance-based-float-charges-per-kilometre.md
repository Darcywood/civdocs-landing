# Distance-Based Float Charges: Flat Rate Plus Per Kilometre

A distance-based float charge starts with a flat rate that covers moves up to a set distance, then charges every extra kilometre at a per-kilometre rate. For example, a flat rate for moves up to 40 km, then $10 for every kilometre over 40 km. The distance comes from the driving distance between the two jobs.

This suits plant hire businesses whose machines move short distances some weeks and long distances others. A flat float fee on its own can leave long moves undercharged, and charging every float by the kilometre can make short moves fiddly.

## How the charge is built

| Part | Example | What it covers |
|---|---|---|
| Flat rate | Your base float charge | Moves up to the threshold |
| Distance threshold | 40 km | The point where extra charges start |
| Per-kilometre rate | $10/km | Each kilometre over the threshold |
| Waiting time | Minutes or hours waited | Time the float spent waiting |

The numbers above are examples of how the setup works, not recommended rates. Your own rates depend on your float costs and client agreements.

## A worked example

Say your float shift charge is a flat rate, with extra kilometres over 40 km charged at $10/km.

- A move of 25 km is under the threshold, so only the flat rate applies.
- A move of 40 km is at the threshold, so only the flat rate applies.
- A move of 65 km is 25 km over the threshold, so the charge is the flat rate plus 25 km at $10/km, which is $250 on top of the flat rate.

Working that out by hand for every float is slow, and it's easy to get the distance wrong when it's guessed.

## Let the distance be worked out from the job pins

In CivDocs, each job has a site location. When a float is added, a Google Maps distance lookup works out the driving distance between the two job pins, so floats can be priced on the fly.

1. Go to Plant > Float Fees and click Create float shift.
2. Set the flat rate.
3. Add a distance threshold and per-kilometre rate if you charge one.
4. Set up waiting time if needed.
5. Save.

You can create as many float shift charges as you need, so different clients or different types of float can have their own setup.

## Adding a distance-based float

1. On the main dashboard, click Add float shift, or accept the prompt when an operator logs hours on a machine that's changed jobs.
2. Pick the float shift charge and the jobs it moved between.
3. The driving distance is worked out from the job pins.
4. Enter any waiting time.
5. The float goes on the docket, creates a receipt and lands on the job for invoicing.

## Why job locations matter

The distance is only as good as the job locations. If a job pin is in the wrong spot, the distance will be wrong too. When setting up a job, check the site location is right. The location is also used by scheduling, which sends the operator a pin drop of where the job is.

## Distance-based float checklist

- Each job has the correct site location
- Float shift charges have the right flat rate, threshold and per-kilometre rate
- Different float setups are created where clients have different agreements
- Operators know how to add a float or accept the prompt
- Waiting time is entered where it applies
- Floats show on the docket and on the job before invoicing

## Glade Civil and float movements

[Glade Civil](/case-studies/glade-civil) runs graders on major Victorian projects, and machines move between sites regularly. CivDocs flags a float fee to the operator when a machine moves site, so float fees stop getting missed. Reece from Glade Civil says CivDocs is "Perfect for tracking UTS/GPS and float movements."

## Frequently asked questions

### Can I charge a flat float fee without a distance rate?

Yes. The distance threshold and per-kilometre rate are optional. You can set a flat rate only.

### How does CivDocs work out the float distance?

It uses a Google Maps distance lookup to work out the driving distance between the two job pins.

### Can I have different float charges for different clients?

You can create as many float shift charges as you need, so you can set up different charges for different situations.

### Does CivDocs track what the float company charges me?

No. Float fees in CivDocs track what you charge the client, not the float company's cost.

See [float fees](/features/plant-and-equipment/float-fees) for the full setup, and [jobs](/features/jobs) for how job locations and charges fit together.
