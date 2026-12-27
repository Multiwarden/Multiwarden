# Vault health across every account

**ID:** `vault-health` · **Status:** see [parity](../parity.md)

## What the user gets

A **Health** page that says how many passwords need fixing, in every unlocked account together, and
lists the exposed, weak and reused ones. It is open to every account, not only Premium accounts.
Below the passwords, **Clean-up** lists duplicate logins ([vault-tidy](vault-tidy.md)).

## Rules

1. Health is open to every account, free or Premium, on bitwarden.com and self-hosted servers
   alike.
2. It covers the personal logins with a password that are not in the trash, in every unlocked
   account. The summary counts them all: "6 of 84 passwords need fixing".
3. A login is listed once, under its most serious risk: exposed, then weak, then reused.
   - Exposed: the password was found in a data breach.
   - Weak: its zxcvbn score is below 3, as in Bitwarden's report.
   - Reused: a login for another site or username has the same password, in any unlocked account.
     Copies of one login are duplicates and not reuse.
4. With more than one account unlocked, every login in a list has its account's avatar. Choosing a
   login opens it in its own account.
5. Reports are built on the device. For exposed passwords only the first five characters of each
   password's SHA-1 hash are sent, to Have I Been Pwned's range API. No password or full hash leaves
   the device.
6. When a password can't be checked the page says so and offers "Try again". It never shows an
   incomplete result as healthy.
7. With [Hide Premium notices](hide-premium-notices.md) on, no Premium upgrade row is shown in
   the reports.
8. No other checks are added, such as old passwords or logins without two-step login.
9. Health has the same icon on every platform: Bitwarden's heart with a pulse line, from the
   extension's Health tab. In its lists exposed is an error icon, weak a warning, reused circling
   arrows and duplicates a copy icon.

## Platform notes

### Browser extension

The popup's Health tab, opened to everyone by `apps/browser/src/multiwarden/health-for-everyone.ts`
([clients#33](https://github.com/multiwarden/clients/pull/33)). The report over every account is in
`libs/common/src/multiwarden/account-health.ts`
([clients#55](https://github.com/multiwarden/clients/pull/55)), which the desktop app shares.
Bitwarden's introduction comes first, and nothing is checked before the user starts it there.

### Android

Settings → Health ([android#42](https://github.com/multiwarden/android/pull/42)). Bitwarden's
Android app has no vault health reports, so the page is Multiwarden's own. It uses the strength and
breach checks that Bitwarden's app has for a single password. The passwords are checked when the
page opens.

### Desktop

Health in the side navigation ([clients#55](https://github.com/multiwarden/clients/pull/55)).
Bitwarden's desktop app has no vault health reports. The passwords are checked when the page opens.

### iOS

Settings → Health, as on Android
([ios#21](https://github.com/multiwarden/ios/pull/21)).
