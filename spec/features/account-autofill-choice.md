# Leaving an account out of autofill

**ID:** `account-autofill-choice` · **Status:** see [parity](../parity.md)

## What the user gets

A choice per account whether its items are suggested on websites. The account stays unlocked and
its items stay in the vault and in search.

## Rules

1. Every account is suggested by default.
2. Items of an account that is left out are not suggested, counted or filled on websites, by
   shortcut or on page load either.
3. A passkey sign-in where the site doesn't name a passkey skips the account. A passkey the site
   names still works, whichever account holds it.
4. Saving is not affected: the account can still be chosen, and updating its logins is offered.
5. The choice is stored on the device only, next to the [account's name](account-names.md).

## Platform notes

### Browser extension

Settings → Multiwarden → Accounts, then the account. In the popup, the choice applies to the
suggestions of the Combined view; a single account's own vault still lists its matches
([clients#58](https://github.com/multiwarden/clients/pull/58)).

### Desktop

Doesn't apply: the desktop app doesn't fill in websites.

### Android

Applies to autofill and to Credential Manager, for passwords and passkeys
([android#45](https://github.com/multiwarden/android/pull/45)).

### iOS

Applies to the AutoFill list and to the suggestions above the keyboard
([ios#23](https://github.com/multiwarden/ios/pull/23)).
