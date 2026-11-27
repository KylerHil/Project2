## Drafts, editing and redirects

While an article is a draft, its slug is not stored. The editor calls `slugify` on every change to the title and shows the result in the preview line, but nothing is saved. Writers can change the title as often as they like before publishing, and the preview simply follows.

When the article is published, the publishing service computes the slug from the title at that moment, makes it unique within the publication, and stores it with the article. From then on the stored slug is the article's address. Editing the title of a published article does not change its slug, because that would break every existing link to the article. The editor shows a small note under the title field explaining this when the writer edits the title of a published article.

Writers who want a new address after a title change can explicitly regenerate the slug from the article settings. In that case the publishing service calls `slugify` with the new title, stores the new slug, and keeps the old one as a redirect, so that old links continue to work. Redirects are stored indefinitely and are never reused for other articles in the same publication.

Unpublishing an article and publishing it again keeps its stored slug. Deleting an article releases its slug only after thirty days, so that an accidental deletion followed by a restore does not change the address.

None of these flows affect how `slugify` works. It is always called with a title and always returns the slug for that title, without knowing whether the result will be shown in a preview, stored for a new article, or used to regenerate the address of an old one. All the decisions about when to call it, and what to do with the result, belong to the editor and the publishing service.
