# Hide Premium notices

**ID:** `hide-premium-notices` · **Status:** see [parity](../parity.md)

## What the user gets

An option to hide Bitwarden's Premium upgrade badges, banners and spotlights.

## Rules

1. Off by default.
2. Hides upgrade prompts only. Premium features themselves, and messages about what an account
   can or can't do, stay.
3. "Archive" is not offered for items of accounts without Premium, in Combined by the item's own
   account. The archive itself is hidden while no account shown has Premium or archived items, so
   items archived before Premium ended stay reachable and can be unarchived.

## Platform notes

### Browser extension

Hides `app-premium-badge`, `billing-premium-upgrade-nudge` and anything marked
`data-multiwarden-premium` (`popup/multiwarden-popup-settings.ts`).

### Android

`MultiwardenPremiumStateManager` wraps Bitwarden's `PremiumStateManager`: the vault's "Upgrade to
Premium" card, the "Upgraded to Premium" card and the Plan row in Settings are not offered. A
"needs attention" card about an existing subscription still shows
([android#23](https://github.com/multiwarden/android/pull/23)).

### Desktop

Same CSS as the extension, shared in `libs/angular/src/multiwarden/multiwarden-premium-notices.ts`.
