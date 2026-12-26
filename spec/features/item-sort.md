# Sorting the vault list

**ID:** `item-sort` · **Status:** see [parity](../parity.md)

## What the user gets

The vault list can be sorted by name, last edited, created or last used, instead of only by name.

## Rules

1. Orders: name (A to Z, the default), last edited (newest first), created (newest first), last
   used (most recent first). Items never used go last.
2. The choice is remembered on the device, for every account.
3. Favorites keep their own section; sorting applies within each section.

## Platform notes

### Browser extension

`apps/browser/src/multiwarden/item-sort.ts`; the sort button sits next to the folder chips
([clients#33](https://github.com/multiwarden/clients/pull/33)).

### Android

A sort button in the top bar of the vault and of every item list. "Last used" counts opening,
copying and filling from the app. It doesn't count filling straight from the keyboard or the
autofill popup, because Android doesn't tell the app which item was chosen there.

### Desktop

Not needed: the desktop vault table already sorts by its columns.
