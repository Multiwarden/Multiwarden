# Multiwarden settings

**ID:** `multiwarden-settings` · **Status:** see [parity](../parity.md)

## What the user gets

A **Multiwarden** page in Settings with the options only Multiwarden has, and what version is
running.

## Rules

1. Settings are the same for every account (device-wide), not per account. The exceptions are an
   account's own name and autofill choice, which open from the list of accounts.
2. The page lists, where the platform has the feature:
   - Each account — [`account-names`](account-names.md),
     [`account-autofill-choice`](account-autofill-choice.md)
   - Remember the save account per site (on) — [`save-account-picker`](save-account-picker.md)
   - Suggest the last used account first (on) — [`preferred-account`](preferred-account.md)
   - Autofill on page load account (Remembered) — [`page-load-account`](page-load-account.md)
   - Hide Premium notices (off) — [`hide-premium-notices`](hide-premium-notices.md)
   - Compact layout (off) — [`compact-layout`](compact-layout.md)
3. An About section shows the Multiwarden version, the Bitwarden version it is based on, and
   links to release notes, the source and "Report an issue".
4. Defaults are the same on every platform.
5. Its entry in Settings has the Multiwarden icon in one colour, where Settings entries have icons.

## Platform notes

### Browser extension

`apps/browser/src/multiwarden/multiwarden-settings.ts` and `popup/multiwarden-settings.component.*`.

### Android

A **Multiwarden** row below About in Settings (after login), with the save account
and Hide Premium notices options and the About section
([android#23](https://github.com/multiwarden/android/pull/23)). Page-load and compact layout
options don't apply to the Android app.

### Desktop

A **Multiwarden** tab in Settings with Hide Premium notices, Compact layout and the About section
([clients#25](https://github.com/multiwarden/clients/pull/25),
[clients#33](https://github.com/multiwarden/clients/pull/33)). Save-account and page-load
options don't apply to the desktop app.
