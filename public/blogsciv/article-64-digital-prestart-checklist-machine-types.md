# Custom Prestart Checklists for Each Machine Type: How They Work

Custom prestart checklists let admins give each machine type its own checks. In CivDocs, templates are set up per machine type in Plant and equipment settings, and any type without a live template keeps the standard prestart of about 19 items.

A roller, a loader, a dozer and an excavator don't get checked the same way. A drum, a bucket, a blade and a ripper each have their own wear points, and a single generic list tends to leave something out or pad the check with items that don't apply.

## Where custom templates live

Custom prestart templates sit in Plant and equipment settings, under Pre-starts. The screen lists each machine type with its template, and each one is marked Draft or Live. A New template for a machine type button starts a new one.

Only templates marked Live are in use. A template left in Draft doesn't change what operators see, which is handy while you're still deciding on the wording.

## What admins can change

There are about 20 machine types in CivDocs, including graders, excavators, rollers, loaders and dozers. For each one, admins can:

- edit the standard items so they suit that machine
- build a custom prestart form from scratch for that type
- leave the type alone, so it keeps the standard CivDocs prestart

| Machine type | Prestart used |
|---|---|
| Excavator | Its own custom template, or the standard prestart |
| Roller | Its own custom template, or the standard prestart |
| Loader | Its own custom template, or the standard prestart |
| Dozer | Its own custom template, or the standard prestart |
| Grader | Its own custom template, or the standard prestart |
| Any type without a live template | The standard CivDocs prestart |

## What stays the same whatever the template

The checklist can change, but the flow on the operator's phone doesn't. Every prestart is still 3 steps:

1. Details. The operator and company are filled in. The operator picks the machine and the job, then enters the machine hours, which are checked against the last prestart for that machine.
2. Checklist. Each item is marked OK, N/A or Fault. A photo or note can go on any item.
3. Sign off. The name is filled in, and so is the signature once they've signed the first time.

A fault on any template notifies the mechanic straight away, the same as on the standard prestart. More on that is on the [fault reporting](/features/prestarts/fault-reporting) page.

## Planning the checks for each type

Before you build a template, write down what actually goes wrong on that machine. Ask the mechanic which faults keep coming back, and ask operators which items they skip because they don't apply.

A few questions help:

- Which parts wear fastest on this type?
- Which items on the standard list are always marked N/A?
- What would you want a photo of if it failed?
- Does this type carry attachments that need their own check?

Keep the list tight. Operators have to finish a prestart in one go, because there's no saving halfway and coming back, so a list padded with filler items just slows the morning down.

## Photos on custom prestarts

Two toggles sit under the templates on the same settings screen:

- Require machine photos. Operators must take photos of the machine, such as the hour reading, before they can finish the checklist step. The photos go on the prestart report.
- Require a note and photo for a failed check. An item marked Fault needs a note and a photo before the operator can continue.

## Light vehicles and combos

Light vehicles have their own prestarts, and the driver enters the odometer reading on them. See [light vehicles](/features/plant-and-equipment/light-vehicles).

Combos work differently again. A combo is a set of plant that goes out together, like a truck and tag trailer carrying an excavator and a posi track. When the operator picks a pre-made combo, a prestart comes up for each item in it, and every one of them is required.

## Where completed prestarts end up

Once submitted, a prestart opens in the PDF viewer. It also shows in the logbook in plant hire view, in Forms, and on that machine's page in [plant and equipment](/features/plant-and-equipment), next to its prestart history, faults, service reminders and hours.

## Setting up templates: a short checklist

- List the machine types in your fleet and pick the ones that need their own checks first
- Draft each template, keep it in Draft until it's right, then switch it to Live
- Decide whether to turn on machine photos or compulsory fault photos

## Bono's Excavations

[Bono's Excavations](/case-studies/bonos-excavations) runs a mixed fleet on the Atherton Tablelands: excavators from 8 to 35 tonne, Cat 299D tracked loaders, rollers, 4 Cat 12M graders with GPS, a Cat D8T dozer with GPS, water trucks and articulated dump trucks. Across Bono's and Tableland Traffic Services, crews log prestarts in CivDocs. That's the kind of fleet where one checklist for every machine starts to fall short.

## Frequently asked questions

### Can each machine type have its own prestart checklist?

Yes. Admins can set up custom prestart templates for different machine types in Plant and equipment settings. There are about 20 machine types, like graders, excavators, rollers, loaders and dozers.

### What happens to a machine type without its own template?

It keeps the standard CivDocs prestart, which has about 19 checklist items.

### Does a draft template change what operators see?

No. Templates are marked Draft or Live, and only Live templates are in use.

### Do custom prestarts still alert the mechanic about faults?

Yes. On any prestart, an item marked Fault notifies the mechanic straight away and stays on the dashboard until the mechanic or an admin marks it fixed.

You can also download our free [plant prestart checklist template](/free-tools/templates/plant-prestart-checklist) as a PDF or Excel file.
