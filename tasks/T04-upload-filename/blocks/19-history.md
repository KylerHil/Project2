## Change history

- **v1.0**: accepted PDF, JPEG and PNG files up to 10 MiB, with a single error message string for any rejection.
- **v1.1**: added Word and Excel documents for staff, and raised the general limit to 25 MiB after complaints about high-resolution inspection scans.
- **v1.2**: changed the result to the current `ok` and `errors` shape, so that the portal could show every problem at once and translate the messages.
- **v1.3**: added the forbidden character rule after a name containing a slash broke the download of a whole zip archive for one property.
- **v1.4**: added HEIC for iPhone photos, plain text and CSV for bank and payment exports, and the smaller size limit for text and CSV after the search indexer slowdown.
- **v1.5**: added the MIME type consistency rule and removed the alternative MIME types that earlier versions accepted, after renamed executables were found in storage.
- **v1.6**: added the hidden file rule when the office app gained folder uploads, and the name length limit after the document list layout problems on phones.
- **v1.7**: introduced alphabetical ordering of codes and documented that each code appears at most once, to stabilize rejection records and the support dashboard.
- **v1.8** (current): moved the email ingestion worker and the bulk import tool onto this function, replacing their own checks, and added the support dashboard that counts rejections per code.

Older behaviour is not kept behind flags. All entry points move to the new rules in the same release. Documents that were accepted under older rules stay in storage and are not checked again, even when a later rule would reject them; support handles the rare problems they cause by renaming the documents by hand.
