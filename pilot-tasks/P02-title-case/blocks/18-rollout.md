## Operations and rollout

Changes to `toTitleCase` affect every headline on every magazine at once, so they are rolled out carefully. Before a change is merged, the developer runs the archive comparison script, which formats all 120,000 archived raw headlines with both the old and the new implementation and produces a report of every headline whose display form would change. The copy desk reviews a sample of that report, and a change is merged only when they agree that every difference is intended.

After the change is deployed, the archive re-indexing job is scheduled for the next quiet period, usually early on a Sunday morning, to recompute the stored display headlines. Until the job has run, freshly saved articles use the new rules while older articles still show headlines formatted with the old ones. This window is accepted because the differences are small, but it is kept as short as possible, and the job is never scheduled on the evening before a newsletter goes out.

The browser bundle that contains the module is cached by readers' browsers for up to a day. For that reason, any change to the rules ships in the server first, and the live preview in the article editor may briefly show the old behaviour. Writers have been told that the preview is a guide and that the stored display headline is authoritative.

Rollback is simple, because the function has no state and no stored configuration: redeploying the previous version and re-running the re-indexing job restores the previous display headlines exactly. This has been needed once, when a change to apostrophe handling turned out to affect far more archived headlines than the sample had suggested.

Monitoring is limited to the re-indexing job, which reports how many stored display headlines changed in each run. A count far above the number predicted by the comparison script is investigated before the next newsletter send.
