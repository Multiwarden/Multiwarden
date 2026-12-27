# Sorting the vault list

**ID:** `item-sort` · **Status:** see [parity](../parity.md)

## What the user gets

The vault list can be sorted by name, last edited, created or last used, instead of only by name.

## Rules

1. Orders: name (A to Z, the default), last edited (newest first), created (newest first), last
   used (most recent first). Items never used go last.
2. The choice is remembered on the device, for every account.
3. Favorites keep their own section; sorting applies within each section.
4. The sort button is an up arrow next to a down arrow on every platform.

## Platform notes

### Browser extension

`apps/browser/src/multiwarden/item-sort.ts`; the sort button sits next to the search field
and orders "All items" and search results.

### Android

A sort button in the top bar of the vault and of every item list. "Last used" counts opening,
copying and filling from the app. It doesn't count filling straight from the keyboard or the
autofill popup, because Android doesn't tell the app which item was chosen there.

### Desktop

Not needed: the desktop vault table sorts by name and owner from its column headers.

### iOS

A sort button in the top bar of the vault and of every item list. "Last used" counts opening an
item, copying from it and filling it, including from the QuickType bar. Bitwarden's iOS app doesn't
keep this, so Multiwarden remembers the times of the last 1,000 items on the device.
