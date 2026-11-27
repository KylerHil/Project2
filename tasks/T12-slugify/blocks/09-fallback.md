## Fallback slug

Some titles contain no letters or digits that survive the rules above. A title made only of emoji, such as `🎉🎉🎉`, a title made only of punctuation, such as `???`, a title written entirely in a script that is not folded to ASCII, and an empty title all produce an empty string after separators have been turned into hyphens and edge hyphens have been removed. An empty slug would give the article the address of the publication's article index, which is not acceptable.

In that case the function returns the fixed fallback slug `untitled`. The fallback is used whenever the slug would otherwise be empty, and only then. A title that produces at least one letter or digit never gets the fallback, even if only a single letter or digit survives: the title `A` gives the slug `a`, and the title `#1` gives the slug `1`.

The empty title deserves a special mention because it is the most common case by far. The editor calls the function on every keystroke, starting with the empty title of a new draft, and the preview line then shows `/p/untitled` until the writer types the first letter. Writers are used to this and nobody has complained about it, so the behaviour is fixed.

The fallback is the same for every publication and every language. Translating it, for example to `sans-titre` for French publications, was considered and rejected, because it would make the function depend on the publication's language setting, which it does not receive.

Several articles in the same publication can end up with the fallback slug. Turning repeated fallbacks into unique addresses is the job of the publishing service, as for any other repeated slug, and this function always returns exactly `untitled` without a number or any other decoration.
