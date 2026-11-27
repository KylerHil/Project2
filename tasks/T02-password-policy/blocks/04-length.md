## Length

Every password must be at least a minimum length and at most 128 characters long. The minimum depends on the role in the context: 10 characters for members and 14 characters for admins. A candidate below the minimum for its role produces `TOO_SHORT`. A candidate longer than 128 characters produces `TOO_LONG`. Both limits are inclusive, so a member password of exactly 10 characters and any password of exactly 128 characters are fine as far as length is concerned.

Length is measured in Unicode code points, not in UTF-16 code units. In TypeScript, the simplest way to do this is `Array.from(password).length`. The difference matters for characters outside the Basic Multilingual Plane, such as emoji: an emoji counts as one character, even though `password.length` would count it as two. Some users, especially on phones, put emoji in passwords, and an earlier version that used `password.length` accepted passwords that were visibly too short. No other Unicode normalization is applied; the candidate is measured exactly as typed.

The higher minimum for admins exists because admin accounts can connect bank accounts and approve payroll. An attacker who guesses an admin password can move money, so the security team asked for a longer minimum, which matches the guidance in the cyber insurance policy that Ledgerly holds.

The upper limit is generous. It exists because the hashing step downstream has a cost that grows with input length, and an attacker could otherwise send multi-megabyte passwords to slow down the sign-in servers. Password managers generate passwords well below 128 characters, so no real user should ever see `TOO_LONG`.

An empty string is a valid input and simply produces `TOO_SHORT`, along with any other codes that apply to it. The length rule never prevents other rules from being checked: every rule is evaluated independently, and the result contains every code that applies.
