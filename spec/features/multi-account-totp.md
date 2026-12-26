# TOTP from the item's own account

**ID:** `multi-account-totp` · **Status:** see [parity](../parity.md)

## What the user gets

Copying or auto-copying a verification code works for items from any unlocked account.

## Rules

1. The code is generated from the owning account's item.
2. Whether TOTP is available (Premium or organization access) is decided by the owning account,
   not the active one.
3. Auto-copy after fill follows the owning account's setting where the setting is per account.

## Platform notes

### Browser extension

`autofill.service.ts` uses the owning account for the premium check.

### Android

`AutofillTotpManagerImpl` uses the owning account's premium status and code.

### Desktop

Copy verification code makes the item's account active and checks that account's Premium
(`apps/desktop/src/multiwarden/multiwarden-totp.ts`,
[clients#41](https://github.com/multiwarden/clients/pull/41)). The desktop app has no fill, so
rule 3 doesn't apply.

### iOS

The codes in the AutoFill extension's list and the QuickType bar, for the same accounts as
[autofill](multi-account-autofill.md).
