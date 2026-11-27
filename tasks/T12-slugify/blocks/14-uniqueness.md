## Unique addresses

Two articles in the same publication can have titles that produce the same slug. Weekly newsletters are especially prone to this: a publication that sends "Weekly Roundup" every Friday produces the slug `weekly-roundup` every week. Addresses must nevertheless be unique within a publication, or one article would hide another.

Uniqueness is handled entirely by the publishing service, not by `slugify`. When an article is published, the service computes the slug with this function and then checks whether it is already used in the same publication. If it is, the service appends a hyphen and the smallest number that makes the address unique, starting from 2: `weekly-roundup-2`, `weekly-roundup-3`, and so on. The import tool does the same when it brings in archives.

This function must not try to make slugs unique, must not append numbers, and must not accept any additional argument such as a list of existing slugs or a publication id. It always returns the plain slug for the title it receives. Keeping uniqueness out of the function is what allows the editor to show a preview without asking the server, and it keeps this function pure.

Slugs are unique only within a publication, never globally. The same slug can appear in thousands of publications without any problem, since each publication has its own subdomain. The publishing service therefore only checks the articles of the publication that is publishing.

Writers sometimes ask why the numbered suffix is not shown in the editor preview. The reason is that the preview only shows what `slugify` returns, and the suffix is only decided at the moment of publishing, when another article with the same slug might have been published in the meantime. The help center explains this and recommends editing titles or custom slugs for recurring newsletters when a clean address matters to the writer.
