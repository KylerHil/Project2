## Repeated characters

A password must not contain three or more identical characters in a row anywhere in it, such as `aaa`, `777`, `!!!` or three spaces. When it does, the result includes the code `REPEATED_CHARACTERS`, once, no matter how many such runs the password has. Two identical characters in a row are fine, as in `bookkeeper`. Characters are identical only when they are exactly the same character, so `aAa` is not a run.
