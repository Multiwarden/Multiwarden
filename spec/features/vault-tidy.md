# Tidy up vault

**ID:** `vault-tidy` · **Status:** see [parity](../parity.md)

## What the user gets

A page that finds duplicate logins across every unlocked account and merges them, and lists
passwords that are old or about to expire.

## Rules

1. Duplicates are logins with the same site and username, compared across every unlocked account.
2. Merging keeps the most recently changed copy, adds the other copies' websites to it and moves
   the other copies in the same account to the trash. Copies in another account or in an
   organization are left alone and listed as skipped.
3. Nothing is merged without the user confirming the group.
4. Old passwords: unchanged for more than 12 months. Expiring passwords: a custom field named
   "Expires" (or "Expiry", "Expiration", "Verloopt") holding a date within 30 days.
5. All of it runs on the device; nothing new is sent to a server.

## Platform notes

### Browser extension

Settings → Multiwarden → Vault → Tidy up vault. Logic in `libs/common/src/multiwarden/vault-tidy.ts`
([clients#33](https://github.com/multiwarden/clients/pull/33)), which the desktop app can reuse.

### Android

### Desktop

Settings → Multiwarden → Vault → Tidy up vault opens a dialog with the same lists, from the
shared `vault-tidy.ts`. Choosing an item closes the dialog and searches the vault list for it
([clients#41](https://github.com/multiwarden/clients/pull/41)).
