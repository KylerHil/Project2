## Capitalising a part

Capitalising a part means writing its first character in upper case and all of its remaining letters in lower case. The part `"recipes"` becomes `"Recipes"`, the part `"RECIPEs"` becomes `"Recipes"`, and the part `"rEcIpEs"` becomes `"Recipes"`. Characters that are not letters, such as digits and punctuation, are unaffected by case conversion and stay exactly where they are, so `"recipes,"` becomes `"Recipes,"` and `"20th"` stays `"20th"`.

Headline words are capitalised in this way except where this specification states otherwise. Acronyms are one such case and are described in their own section. The point of the rule is that the display headline should not depend on how the writer happened to type it: `"best bakeries"`, `"Best bakeries"` and `"bEsT bAkErIeS"` all produce `"Best Bakeries"`.

Letters after the first are always lowered, even when the writer capitalised them deliberately. This affects some brand names and surnames, for example `"McDonald"` becomes `"Mcdonald"` and `"iPhone"` becomes `"Iphone"`. The copy desk is aware of this and uses the lock flag for headlines where it matters; they preferred a simple, predictable rule to a dictionary of exceptions that would need constant maintenance.

Case conversion uses JavaScript's standard `toUpperCase` and `toLowerCase` string methods, without a locale argument. These handle accented Latin letters correctly, so `"église"` becomes `"Église"`. The magazines do not publish in Turkish or other languages whose casing rules differ from the default, so locale-specific behaviour is not needed. If upper-casing a character produces more than one character, as with the German sharp s, the result of the standard method is accepted as it is.

Capitalising is always applied to a part, not to the whole headline at once. A word without hyphens consists of a single part, so for most words capitalising the part and capitalising the word are the same thing.
