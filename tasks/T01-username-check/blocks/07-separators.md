## Separators next to each other

Two separators may never appear next to each other. Any pair of adjacent characters that are both separators, in any combination, produces `CONSECUTIVE_SEPARATORS`. That covers doubled characters such as `__`, `..` and `--`, and mixed pairs such as `._`, `-.` and `_-`. Longer runs such as `___` are rejected for the same reason, because they contain adjacent pairs.

A single separator between other characters is fine, and a name may contain several separators as long as each one is surrounded by letters or digits. For example, `moss.man_and-co` is accepted by this rule, while `moss__man` and `moss.-man` are not.

The rule was introduced after a wave of look-alike accounts on the old forum. Doubled underscores and mixed separators are hard to tell apart at small font sizes, especially in the mention autocomplete on phones, where `seed__swap` and `seed_swap` look the same. Impersonators used this to create accounts that looked like well-known society secretaries and then asked members for seed shipments. Banning adjacent separators removed most of those tricks without forbidding the readable names that members actually want.

This rule is checked after the start and end rules. A candidate such as `_x__y` is reported as `INVALID_START`, not as `CONSECUTIVE_SEPARATORS`. Because the end rule has already run, a name that reaches this check always starts with a letter and ends with a letter or digit, so the only adjacent separators left to find are in the middle of the name.

There is no limit on the total number of separators beyond what this rule and the length limit imply. A name like `a.b.c.d.e` is acceptable here. Moderators have discussed adding a maximum, but the look-alike problem was solved by the adjacency rule and nobody has reported a real issue with names that contain many single separators.
