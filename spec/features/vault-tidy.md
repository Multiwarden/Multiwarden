# Duplicate clean-up

**ID:** `vault-tidy` · **Status:** see [parity](../parity.md)

## What the user gets

**Clean-up** in [Health](vault-health.md) finds duplicate logins across every unlocked account and
merges them. It was a page of its own in Settings before, called Tidy up vault.

## Rules

1. Duplicates are logins with the same site and username, compared across every unlocked account.
   The site is the host of the first website without "www.", and with the port when that isn't the
   usual one: on a home server or router, every port is another service.
2. Merging keeps the most recently changed copy in an account, adds the other copies' websites to it
   and moves the other copies in the same account to the trash. Copies in another account or in an
   organization are left alone.
3. A copy never moves to the trash when that would lose something: a different password, a passkey,
   an authenticator key, notes, a custom field or an attachment that the kept copy doesn't have. The
   date an item was changed doesn't tell which password is the current one, because editing a note
   changes it too.
4. The list has two parts, with one line per duplicate that opens to show its copies:
   - **Ready to merge**, grouped by the account that the merge happens in, with its avatar and email
     address. Each copy says whether it is kept or goes to the trash.
   - **Check by hand**, with the reason: different passwords, different accounts, an organization, or
     details that the others don't have. Each copy has its account's avatar. With different
     passwords, each copy says when its password was changed.
5. Nothing is merged without the user confirming it. "Merge all" merges everything under Ready to
   merge after one confirmation, which says how many copies move to the trash.
6. All of it runs on the device; nothing new is sent to a server.

## Platform notes

### Browser extension and desktop

Health → Duplicates, with the rules in `libs/common/src/multiwarden/vault-tidy.ts`
([clients#33](https://github.com/multiwarden/clients/pull/33),
[clients#55](https://github.com/multiwarden/clients/pull/55)).

### Android

Settings → Health → Duplicates, with the same rules in `MultiwardenVaultTidy.kt`
([android#42](https://github.com/multiwarden/android/pull/42)).

### iOS

Settings → Health → Duplicates, with the same rules in `MultiwardenDuplicateGroup.swift`
([ios#21](https://github.com/multiwarden/ios/pull/21)).
