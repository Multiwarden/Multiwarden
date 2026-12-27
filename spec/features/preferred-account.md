# Preferred account per website

**ID:** `preferred-account` · **Status:** see [parity](../parity.md)

## What the user gets

On each website, items from the account they last used there come first.

## Rules

1. The account is remembered per site when the user fills or saves there. It is the same memory
   that [`save-account-picker`](save-account-picker.md) uses.
2. Its items come before those of other accounts. Within an account the order doesn't change.
3. The keyboard shortcut uses it too, then the active account, then the others.
4. An account [left out of autofill](account-autofill-choice.md) is never put first.
5. "Suggest the last used account first" turns it off. It is on by default.

## Platform notes

### Browser extension

`apps/browser/src/autofill/multiwarden/preferred-account.ts`
([clients#58](https://github.com/multiwarden/clients/pull/58)).

### Desktop

Doesn't apply: the desktop app doesn't fill in websites.

### Android

Per website or app, for logins only. Android itself decides the order in Credential Manager
([android#45](https://github.com/multiwarden/android/pull/45)).

### iOS

Orders the accounts in the AutoFill list. iOS itself decides the order of the suggestions above the
keyboard ([ios#23](https://github.com/multiwarden/ios/pull/23)).
