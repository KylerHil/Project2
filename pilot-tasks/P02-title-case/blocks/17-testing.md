## Testing

The function is covered by unit tests that call `toTitleCase` with a raw headline and compare the result with the expected display headline using strict equality. Tests run with the built-in Node.js test runner, and each test focuses on one rule, using the shortest headline that demonstrates it. Real headlines from the archive are used where possible, because the copy desk finds them easier to review than invented ones.

The tests cover whitespace normalisation, including tabs, line breaks and non-breaking spaces; empty and whitespace-only input; capitalising words typed in lower case, upper case and mixed case; hyphenated words; acronyms, including acronyms inside hyphenated words and acronyms with digits; apostrophes; parts that begin with digits or punctuation; accented letters; and the guarantee that no characters other than letters change. A further test runs the function twice on a set of headlines and checks that the second run changes nothing.

Tests do not mock anything, because the function is pure and has no dependencies. They also do not depend on the current date, the locale of the machine running them, or the order in which they run. The continuous integration server runs the suite with several different locale settings to confirm that the output does not change between them.

When the copy desk reports a formatting problem, the developer who picks up the ticket first adds a failing test with the reported headline and the expected result agreed with the copy desk, then changes the implementation. The test is named after the behaviour rather than the ticket, for example "keeps acronyms inside hyphenated words" rather than "INK-1234". Over time this has produced a readable catalogue of house-style decisions that new copy-desk members also use as a reference.

The browser build runs the same tests in a headless browser once a week, to catch any difference between the server and browser JavaScript engines in how they handle case conversion of unusual characters.
