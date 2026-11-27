## Project overview

Meridian Care runs 34 residential care homes, each staffed around the clock by care assistants, senior carers, nurses, kitchen staff and housekeepers. Rosterly is the rostering tool that the homes' managers use to plan who works which shift. Each home publishes its roster four weeks ahead, and managers fill gaps and swap shifts continually as staff call in sick, take leave or ask to change days.

`canAssignShift` decides whether a particular worker may be put on a particular shift, given the shifts that are already on the roster. It is called every time a manager drags a worker onto a shift on the roster board, every time the automatic gap filler considers a candidate, and every time a shift swap between two workers is approved. If the function says no, the assignment is not made, and the manager is shown the reasons.

The rules it enforces come from several places, among them the employment contracts, which set each worker's weekly hours and the roles they are trained for; the workers' own availability, which they enter in the staff app; and the basic physical constraint that nobody can be in two places at once. Keeping all of these checks in one function means that the roster board, the gap filler and the swap workflow can never disagree about what is allowed, which was a regular source of complaints with the spreadsheets that Rosterly replaced.

The function only answers yes or no, with reasons. It does not suggest alternative workers, rearrange other shifts, or decide which of several valid workers is best for a shift. The gap filler does that, using the function as a filter.

The code lives in the `roster-rules` package and is owned by the workforce systems team. Changes are reviewed by the HR policy lead as well, because the rules have contractual consequences for staff.
