## Project overview

Paperwell is a document portal used by residential property management companies. Tenants, landlords and staff use it to exchange the paperwork that comes with renting a home: signed leases, proof of income, photo identification, inspection photos, repair invoices and rent ledgers. About three hundred management companies use Paperwell, and together they manage roughly ninety thousand homes in the United States and the United Kingdom.

Every document enters Paperwell through an upload. Tenants upload from the tenant portal on their phones, staff upload from the office web app, and many documents arrive by email through an ingestion address that each property has. Because so many different people and devices produce these files, the upload service is the first and most important line of defence against files that would cause trouble later: files that cannot be opened, files that are not what they claim to be, and names that break other parts of the system.

The upload service is a TypeScript package in the Paperwell backend. This document describes one function from it, `validateUpload`, which looks at the metadata of a file before its contents are stored. It receives the file name, its size in bytes and the MIME type reported by the client, and it decides whether the upload may proceed. If it may, the function returns the normalized extension that the storage layer uses to choose a content handler. If it may not, the function returns a list of error codes.

The function does not read the file contents, scan for viruses, generate thumbnails or store anything. Those steps run only after `validateUpload` has accepted the file. Keeping the metadata rules in one pure function means that the tenant portal, the office app, the email ingestion worker and the bulk import tool all accept and reject exactly the same files.

The rest of this document covers the input and result formats, each rule, how the function is called, and the expectations for style, error handling, performance and testing.
