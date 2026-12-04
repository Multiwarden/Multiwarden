# Vault health for every account

**ID:** `vault-health` · **Status:** see [parity](../parity.md)

## What the user gets

The exposed, weak and reused password reports work for every account, not only Premium accounts.

## Rules

1. The reports are open to every account, free or Premium, on bitwarden.com and self-hosted
   servers alike.
2. Reports are built on the device: weak and reused passwords from the decrypted vault, exposed
   passwords from Have I Been Pwned's k-anonymity range API. No password or full hash leaves the
   device.
3. With [Hide Premium notices](hide-premium-notices.md) on, no Premium upgrade row is shown in
   the reports.

## Platform notes

### Browser extension

`apps/browser/src/multiwarden/health-for-everyone.ts` opens the popup's Health tab and its
details ([clients#33](https://github.com/multiwarden/clients/pull/33)).

### Android

Bitwarden's Android app has no vault health reports, so there is nothing to open up.

### Desktop

Bitwarden's desktop app has no vault health reports.
