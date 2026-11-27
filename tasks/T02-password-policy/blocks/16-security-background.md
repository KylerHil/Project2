## Security background

The policy is owned by the security team and is reviewed every year, or sooner after an incident. It follows current guidance for consumer and small-business services: prefer length over complexity, block passwords that attackers try first, and avoid rules that push users toward predictable patterns. Some rules in the policy are stricter than general guidance because of what Ledgerly accounts can do.

Ledgerly does not force periodic password changes. Users change passwords when they want to, or when the security team asks them to after a suspected compromise. Forced rotation was removed four years ago because it led to passwords that differed only by a number at the end.

Sign-in is protected by more than the password. Every business admin must enable two-factor authentication within a week of signup, and members are strongly encouraged to. Sign-in attempts are rate limited per account and per network address, and repeated failures trigger a temporary lock and an email to the account owner. These controls live in other parts of the identity service and do not affect `checkPassword`.

Passwords are hashed with a memory-hard algorithm and a per-user salt before they are stored. The hash parameters are tuned so that a single hash takes about a quarter of a second on the sign-in servers. This is one reason for the upper length limit, and it is also why the policy check runs before hashing: a rejected password never reaches the expensive step.

The policy rules are deliberately simple, explainable and deterministic, so that a user who is told their password was rejected can understand why from the message alone. The security team has turned down proposals for opaque rules, such as a machine-learned guessability score as a hard requirement, because support could not explain a rejection to a frustrated customer on the phone. Every rule in the policy should be one that a support agent can describe in a single sentence.
