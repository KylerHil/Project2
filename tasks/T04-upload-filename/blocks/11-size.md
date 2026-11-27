## File size

Every file must have content and must not be too large. If `sizeBytes` is 0, the errors include `EMPTY_FILE`. Empty files are almost always the result of a failed export or a cancelled download on the user's device, and storing them only produces broken previews.

The general size limit is 25 MiB, which is 26,214,400 bytes. Files with the extensions `txt` and `csv` have a smaller limit of 5 MiB, which is 5,242,880 bytes. If `sizeBytes` is greater than the limit that applies, the errors include `FILE_TOO_LARGE`. Both limits are inclusive: a PDF of exactly 26,214,400 bytes is fine, and so is a CSV of exactly 5,242,880 bytes.

The smaller limit for text and CSV files applies only when the extension is one of those two allowed extensions. When the extension is missing or not allowed, the general limit of 25 MiB applies, because the file will be rejected anyway and the size error should describe the general rule. The MIME type does not affect which limit applies.

The size rules run for every upload, whatever the name looks like. They are independent of the name rules, so a file can be reported as both too large and badly named. This saves users a round trip: someone who has to re-export a scan at a lower resolution can fix the name at the same time.

The general limit comes from the content handlers, which load the whole file into memory to generate previews, and from the mobile networks many tenants use, where uploads of more than a few tens of megabytes often fail halfway. The smaller limit for text and CSV files exists because the search indexer reads them in full, and very large payment exports slowed down indexing for every company sharing the same worker. Staff with larger exports split them by month, which is also how most management companies prefer to file them.
