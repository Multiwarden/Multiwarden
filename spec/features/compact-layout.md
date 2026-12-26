# Compact layout

**ID:** `compact-layout` · **Status:** see [parity](../parity.md)

## What the user gets

An optional denser vault table, navigation and page padding, so more items fit on screen.

## Rules

1. Off by default; turned on in [Multiwarden settings](multiwarden-settings.md).
2. Only spacing changes: every control stays where it is and keeps its size for touch and
   accessibility minimums.

## Platform notes

### Desktop

Settings → Multiwarden → Interface → Compact layout
([clients#33](https://github.com/multiwarden/clients/pull/33)). Rows in the vault list are 52 pixels
high instead of 77.

### Browser extension, Android

Not planned: the popup and phone screens are already compact.
