## Callers

Three parts of Ledgerline call `parseCustomerRows`.

The **import wizard** in the web app is used by most customers. The user uploads a file, the browser sends it to the backend, and the backend runs the CSV parser and this function. The wizard then shows a preview with the first fifty customers, the number of rows skipped, and a list of columns that were ignored. The user can go back, fix the file, and upload it again as often as needed. Nothing is saved until the user confirms the import, at which point the backend calls the function once more on the same rows and passes the result to the import service.

The **scheduled sync** is used by larger accounts that keep their customer list in cloud storage. Every night, it downloads each configured file, runs the CSV parser and this function, and passes the result to the import service without any human review. Because nobody looks at a preview, the rules for skipping rows must be predictable and well documented; account managers point these users to the import help page, which repeats the rules from this specification in plain language.

The **public import API** accepts a CSV file in the body of an HTTP request and returns a summary of the import. It is used by integrators who connect Ledgerline to other systems, such as CRMs and online shops, and who usually send a new file every time their own data changes. The API runs the same CSV parser and this function as the other two entry points, so a file that imports cleanly through the wizard always imports identically through the API.

All three callers pass the header and the rows exactly as the CSV parser returns them, and all three pass the result to the same import service. That service decides whether each customer is new or an update, writes the records, and records an audit entry for every import, listing who imported which file and how many customers it produced.
