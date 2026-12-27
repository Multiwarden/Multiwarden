# Own account names

**ID:** `account-names` · **Status:** see [parity](../parity.md)

## What the user gets

A name of their own for each account, such as "Work", instead of its email address.

## Rules

1. The name is shown wherever the app names an account: menus, badges, folder names, autofill
   suggestions and prompts. The avatar's initials follow it.
2. The email address stays visible where accounts are managed, below the name.
3. The name is stored on the device only. It is not synced, and no server or organization sees it.
4. An account without a name shows its email address. Emptying the name goes back to that.
5. The name is kept when the user logs out and in again. It is at most 40 characters long.

## Platform notes

### Browser extension

Settings → Multiwarden → Accounts, then the account. Rules in
`libs/common/src/multiwarden/account-options.ts`
([clients#58](https://github.com/multiwarden/clients/pull/58)).

### Desktop

Settings → Multiwarden → Accounts, then the account. The account switcher shows the name too
([clients#61](https://github.com/multiwarden/clients/pull/61)).

### Android

Settings → Multiwarden, then the account. The unlock screen keeps the email address
([android#45](https://github.com/multiwarden/android/pull/45)).

### iOS

Settings → Multiwarden has a field for each account. The unlock screen and the owner of a personal
item keep the email address ([ios#23](https://github.com/multiwarden/ios/pull/23)).
