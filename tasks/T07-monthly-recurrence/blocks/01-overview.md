## Project overview

Hollis is an invoicing application for small businesses: plumbers, bookkeepers, dance schools, cleaning companies and similar firms with a few dozen to a few thousand customers. Many of these businesses bill the same customers the same amount at regular intervals, for example a monthly cleaning contract or a termly dance class fee, and Hollis lets them set up a recurring invoice once instead of creating each invoice by hand.

A recurring invoice has a schedule. The most common kind by far is a monthly schedule: an invoice on a chosen day of every month, or of every second, third or sixth month. `expandMonthly` turns such a schedule into a concrete list of invoice dates. Given the rule and the number of dates wanted, it returns the dates on which invoices will be issued, in order.

The function is used whenever Hollis needs to know future invoice dates. The schedule editor shows the next twelve dates as the user edits a rule, so that they can check it does what they expect. The nightly invoicing job asks for upcoming dates to decide which invoices to create today. The cash-flow forecast asks for a year of dates for every active schedule. Because all three use the same function, the dates in the preview are always the dates on which invoices are actually issued, and the forecast agrees with both.

Weekly and yearly schedules exist too, but they are expanded by separate functions with their own documentation; this function deals only with monthly rules. Rules with an interval of twelve months are monthly rules as far as Hollis is concerned, because they are entered on the same screen and behave the same way, and they are handled here.

The code lives in the `schedules` package. It is owned by the billing team, and changes to it are reviewed by the support team as well, since support staff answer most customer questions about unexpected invoice dates.
