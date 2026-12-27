# Machine Service Reminders by Hours: Stopping Missed Services

Machine service reminders email the mechanic and anyone else on the email list before a machine is due for a service. You set how far ahead to send the reminder, for example 100 hours, so there's time to book the service before it's overdue.

Services often got missed because nobody tracked the hours. By the time someone noticed, the machine was already overdue, and sometimes already broken down.

## How the reminder works

Service reminders are set in Plant and Equipment Settings > Service reminders.

1. Go to Plant and Equipment Settings > Service reminders.
2. Set how many hours before the service is due to send the reminder, for example 100 hours.
3. Add the mechanic's email and anyone else who needs it.

When a machine gets within that many hours of its service, everyone on the email list gets an email saying it's coming up. You can add as many emails as you want.

## Where the hours come from

Operators enter machine hours on step 1 of the prestart. The hours are checked against the last prestart for that machine, and if they go backwards or jump way up, a pop-up asks if they're sure. That check helps keep the hours behind the reminder right. See [prestarts](/features/prestarts).

## Choosing how far ahead to remind

The right lead time depends on how hard the machine works and how long it takes to book a service.

| Situation | What to think about |
|---|---|
| Machine works long days | Hours add up fast, so a longer lead time gives more notice |
| Machine works on remote sites | Allow time to get the mechanic or parts to site |
| Servicing done in your own workshop | Allow time to fit it around other repairs |
| Outside service provider | Allow time to book them in |

The example in CivDocs is 100 hours before a machine is due.

## Who should get the email

- the mechanic
- the workshop manager, if you have one
- the owner or operations manager
- anyone who books services with outside providers

## Overdue services on the dashboard

The owner dashboard lists services due and open faults, including machines overdue for a service by hours or kilometres. If a reminder was missed, the dashboard still shows the machine as overdue.

Each machine's page also shows its service reminders and hours, and can flag a service overdue and show when the next service is due.

## After the service

Once the service is done, record it in the machine's [service history](/features/plant-and-equipment/service-history), which sits on the machine's page in [plant and equipment](/features/plant-and-equipment). That keeps a record of what was done and when, which helps at the next service and if the machine is sold later.

## Machines, utes and attachments

| Equipment | Service reminder |
|---|---|
| Machines | By hours, emailed to the mechanic and anyone on the email list |
| Light vehicles | By kilometres, to the admin and the mechanic |
| Attachments | Service and calibration records can be kept, but no due dates or reminders yet |

## Service reminder checklist

- Set the lead time in Plant and Equipment Settings > Service reminders
- Add the mechanic and anyone else who needs the email
- Make sure operators enter hours on every prestart
- Check services due on the dashboard each week
- Record each service in the machine's service history
- Check the next service due on the machine's page after each service

## Bono's Excavations

[Bono's Excavations](/case-studies/bonos-excavations) runs a mixed fleet including excavators from 8 to 35 tonne, rollers, 4 Cat 12M graders with GPS and a Cat D8T dozer with GPS. Across Bono's and Tableland Traffic Services there are 44 machines. On a fleet that size, tracking hours for every machine by hand is where services slip.

## Frequently asked questions

### How far ahead can a service reminder be sent?

You set how many hours before the service is due to send it, for example 100 hours.

### Who gets the service reminder email?

The mechanic and anyone else on the email list. You can add as many emails as you want.

### Where can I see overdue services?

On the dashboard, which lists services due and open faults. Each machine's page can also flag a service overdue.

### Do attachments get service reminders?

Not yet. Service, maintenance and calibration records can be kept for attachments, but there are no due dates or reminders for them.
