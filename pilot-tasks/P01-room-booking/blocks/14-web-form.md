## Web form

Most appointments are created by front-desk staff through the booking form. The form lets the user pick a site, a room, a date, a start time and an end time, and choose whether the appointment is confirmed or tentative. Patient details and notes are entered on a second page that is saved separately.

The web form calls the backend endpoint `POST /appointments/check` as the user changes the room or the time. Requests are debounced by 300 milliseconds so that typing a time does not send a request per keystroke. The endpoint loads the existing appointments for the relevant site and calls `canBook` with those appointments and the candidate built from the form fields. It returns a JSON body of the form `{ "ok": true }` or `{ "ok": false }`, which mirrors the boolean result directly.

The form shows a green check when the result is `true` and a short warning when it is `false`. The wording of that warning is handled by the front end, which currently says "This room is not available at the selected time." Product managers have discussed showing which appointment stands in the way, but that would require a different function that returns details, and it is not planned for this release. `canBook` must keep returning a plain boolean.

When the user presses Save, the backend calls `canBook` once more inside the same database transaction that writes the appointment, so that two users booking the same room at the same moment cannot both succeed. That second call uses exactly the same function with freshly loaded data. If it returns `false`, the save is rolled back and the form shows the same warning.

The form also offers an "edit" mode reached from the day view. In edit mode, the candidate is built from the stored appointment with the user's changes applied, and it keeps its original id. The endpoint passes the unmodified list of stored appointments, which still includes the original version of the appointment being edited.
