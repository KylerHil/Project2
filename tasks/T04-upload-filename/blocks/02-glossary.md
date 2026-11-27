## Glossary

- **Upload**: one file sent to Paperwell by a tenant, landlord or staff member, or arriving as an email attachment.
- **File name**: the `name` field of the upload, exactly as the client or the email reported it. It is the name the user sees in the document list and the name used when documents are downloaded or exported.
- **Extension**: the part of the file name after its last period, such as `pdf` in `lease.pdf`. Paperwell uses the extension, in lowercase, to decide which content handler processes the file.
- **MIME type**: the content type the client reported for the file, such as `application/pdf`. Browsers derive it from the file name or the operating system's file associations; email clients put it in the attachment header.
- **Allowed type**: one of the file types Paperwell accepts, each defined by an extension and its expected MIME type.
- **Content handler**: the component that opens a stored file to generate a preview, extract text for search, or check that it is not corrupt. There is one handler per allowed type.
- **Document list**: the list of documents attached to a lease, a property or a maintenance request, as shown in the portal and the office app.
- **Archive export**: a scheduled job that copies all documents of a management company out of Paperwell so that the company keeps its own records, as many state and national regulations require.
- **Ingestion address**: an email address such as `maple-court@in.paperwell.example`. Attachments sent to it become uploads on that property.
- **Error code**: an upper-case string with underscores that names one problem with an upload, such as `FILE_TOO_LARGE`.

These terms are used in the same way in the code, the tests, the support handbook and this document. When you add a new term to the code, add it here so that support staff can explain rejections to customers in the same words.
