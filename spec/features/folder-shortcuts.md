# One-click folders

**ID:** `folder-shortcuts` · **Status:** see [parity](../parity.md)

## What the user gets

A row of folder chips above the vault list, so a folder is one tap away instead of a filter menu.

## Rules

1. The chips list the folders of the vault being shown; in the [combined vault](combined-vault.md)
   that is every unlocked account's folders, named "account · folder".
2. Tapping a chip shows that folder; tapping it again shows all items.
3. The chips can be turned off in [Multiwarden settings](multiwarden-settings.md) (on by default).

## Platform notes

### Browser extension

Above the popup's item list, together with the sort button
([clients#33](https://github.com/multiwarden/clients/pull/33)).

### Android

Above the vault. The vault's home screen shows groups instead of one list, so a chip opens its
folder, and going back shows all items again.

### Desktop

Not needed: the desktop app already lists folders in its side navigation.
