## Terms used in this module

**E.164.** The international public telecommunication numbering format. In this codebase an E.164 string is always a plus sign followed directly by the country calling code and the national significant number, with no spaces, punctuation or other characters, for example `+4930901820`. It never contains more than fifteen digits in total, a limit that the length rules for the supported countries already respect.

**Country calling code.** The one to three digit code that identifies a country or a shared numbering plan in international dialling. The United States and Canada share calling code `1`. Calling codes are written without a plus sign in the country table and in configuration files.

**National significant number (NSN).** The part of a phone number that follows the country calling code in international format. It does not include any trunk prefix. For a London landline written nationally as `020 7946 0018`, the national significant number is `2079460018`.

**Trunk prefix.** A digit that people dial before a number when calling from inside the same country, and which is dropped when calling from abroad. Germany, the United Kingdom and Australia use `0`. Within the North American plan the digit `1` plays the same role for long-distance calls.

**National format.** A number written the way a person inside the country would dial it, possibly with the trunk prefix in front, and without any country calling code.

**International format.** A number that states its own country calling code, so that it can be dialled the same way from anywhere in the world.

**Default country.** The ISO 3166-1 alpha-2 code of the country the order ships to. It is supplied by the caller and tells the function which country a national-format number belongs to.

**Separator.** Any character that people insert into phone numbers purely for readability. The list of characters that count as separators is fixed and is described together with the input clean-up rules.
