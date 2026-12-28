# Combined vault

**ID:** `combined-vault` · **Status:** see [parity](../parity.md)

## What the user gets

A "Combined" view that shows every unlocked account's vault as one list, so the user doesn't have
to switch accounts to find an item.

## Rules

1. The account menu offers **Combined**, each account, and "Manage accounts". Combined stays on
   until the user picks a single account.
2. In Combined: the vault list, search, filters (folders, organizations, collections) and Sends
   include every unlocked account, each item [labelled](account-labels.md).
3. Opening, filling, copying, editing or deleting an item acts on the item's own account. Where
   the platform's code assumes one active account, the item's account is made active quietly
   first (no sync, no navigation, no visible switch).
4. Creating a new item or Send asks which account it goes into.
5. Pages that work per account (generator, settings) show which account they use and let the
   user change it.
6. An organization's policy that hides an item type (cards, for example) counts for the items of
   its own members' accounts, and not for the other accounts in the list.
7. In Combined no account is the chosen one, only Combined is. Actions on an account never pick
   one silently: "Log out" is about an account the user chose, and its confirmation names the
   account.
8. There is no limit on the number of accounts (Bitwarden's apps stop at five). The Combined icon
   shows up to three avatars; the extension shows two and a "+N" when there are more than three.

### Choosing an account

The account switcher and every other list of accounts look the same on every platform, also
outside Combined:

1. Every account is always listed, in an order that doesn't follow the active account, with
   Combined on top. The chosen one is never left out or moved.
2. Only the chosen row (an account or Combined) has a coloured background, with a check mark at
   its end. Nothing else is ever shown in that place.
3. "Unlocked", "Locked" or "Logged out" is text below the account's name, also for the chosen
   account, and only an account that isn't unlocked has a small lock before it.
4. "Copy or move to account" says which account the item is in now.

A platform's own menu or list of radio buttons is fine for a choice in a form, in the same order.

## Platform notes

### Browser extension

Shared core in `libs/angular/src/multiwarden/` (`MultiwardenCombinedService`); the extension's
`BrowserMultiwardenPlatform`, account menu and combined item in
`apps/browser/src/multiwarden/popup/`.

In Combined, the accounts page has one list of accounts, "Lock all" and "Log out". "Lock now" is
only in the single account view.

### Android

**Combined** ("All unlocked accounts together") at the top of the vault screen's account
switcher, while more than one account is unlocked. Lists, collections, search, Sends and the
autofill item picker show every unlocked account. Another account's item opens, copies, edits and
deletes in its own account, and a new item or Send asks which account it goes into
([android#18](https://github.com/multiwarden/android/pull/18), [android#35](https://github.com/multiwarden/android/pull/35),
[android#36](https://github.com/multiwarden/android/pull/36)).

### Desktop

Same shared core; `DesktopMultiwardenPlatform` and the desktop hooks in
`apps/desktop/src/multiwarden/` ([clients#25](https://github.com/multiwarden/clients/pull/25)).
"Combined" is in the account switcher; while it is on, the button that opens the switcher shows
the Combined icon (two circles when the side menu is collapsed). The filters list every unlocked account's folders,
organizations and collections. Bulk actions run in each item's own account; adding to a folder or
collection needs items of one account.
