## Metadata objects

The value of any property whose key is exactly `metadata`, at any depth of the payload, is copied unchanged: none of the keys inside it are converted, however deeply they are nested, so `{ "metadata": { "gift_wrap": true } }` stays exactly that. The `metadata` key itself, which contains no underscore, keeps its name. These values hold merchant-defined fields, and the merchants look them up by their original spelling.
