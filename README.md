# 2027 month-end close calendar for the US, England and Wales

**Actigy BPO calculated that the fifth shared business day falls after the 7th in four working months of 2027** when teams observe US federal holidays and bank holidays in England and Wales. The latest is **Monday, May 10**, for the April close.

[Open the Actigy BPO online calendar](https://actigy.com/resources/month-end-close-calendar-us-england-wales/) · [View the CSV](shared-close-dates-2027.csv) · [Download ZIP](https://github.com/ActigyBPO/month-end-close-calendar/archive/refs/heads/main.zip)

**Run offline.** Open [calculator.html](calculator.html) from the extracted folder in a browser. Choose a working month and the business day to target. Inputs stay on your device. Use office closure dates only.

## Which closes need more time?

| Reporting period | US day 5 | England and Wales day 5 | Shared day 5 | Delay vs weekdays only |
| --- | --- | --- | --- | ---: |
| December 2026 | Jan 8 | Jan 8 | Jan 8 | 1 day |
| April 2027 | May 7 | May 10 | May 10 | 3 days |
| June 2027 | Jul 8 | Jul 7 | Jul 8 | 1 day |
| August 2027 | Sep 8 | Sep 7 | Sep 8 | 1 day |

All dates in the last four columns refer to 2027. The [12-month CSV](shared-close-dates-2027.csv) covers work performed from January to December 2027, closing December 2026 through November 2027. A December 2027 close would need January 2028 dates.

## How to count a shared business day

The calculator starts on the first day of the working month. It skips weekends and each date when either office is closed. It then selects the requested day from the remaining dates. It also calculates both offices’ local targets separately.

For the April close, May 3 is a bank holiday in England and Wales. The teams share four workdays from May 4 through May 7. A process needing four shared days to prepare the accounts and another day for approval reaches the reviewer on May 10. Assigning one preparation day locally would only help if the source documents were available there.

To model a company calendar, edit each office’s weekday closures in the calculator and export all twelve months. Removing a holiday from one list leaves the other office’s closure in force. A blank date in an export means the requested ordinal exceeds the available days.

## Data and checks

The reference file includes each office’s fifth day, shared days 3, 5 and 7, all shared open-day counts and the closure lists. Dates use ISO 8601. Within each closure cell, a vertical bar separates dates. Relative to weekdays alone, the shared targets add 3, 6 and 7 calendar days respectively across the twelve months.

- [Actigy BPO methodology and charts](https://actigy.com/resources/month-end-close-calendar-us-england-wales/) explain the working-month convention.
- [US Office of Personnel Management](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/) lists observed federal holidays. The 2028 schedule supplies December 31, 2027.
- [GOV.UK bank holidays](https://www.gov.uk/bank-holidays) supplies the England and Wales schedule. Scotland and Northern Ireland have different calendars.

Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).

## Planning the close

Set separate deadlines for missing invoices in [procure-to-pay](https://actigy.com/services/procure-to-pay-outsourcing/) and unapplied receipts in [order-to-cash](https://actigy.com/services/order-to-cash-outsourcing/). Reserve shared review days for [record-to-report reconciliations](https://actigy.com/services/record-to-report-outsourcing/). Check local working hours and approval cutoffs before promising a date.

## Reproduce and cite

With Node.js 20 or later, run `node --test calculator.test.mjs` from the extracted folder. The [tests](calculator.test.mjs) run the calculation code embedded in the HTML and check the CSV. No packages are required.

Actigy BPO (2026). *Month-end close calendar*, version 1.0.0, December 25. [Citation metadata](CITATION.cff) · [Permanent link to this dataset](https://github.com/ActigyBPO/month-end-close-calendar/blob/834403314ab5554d3fa27453b767020ec713e482/shared-close-dates-2027.csv)

Specify the working month, the offices and any local changes to the holiday lists.
