# Multiwarden feature spec

Multiwarden is built in separate forks: the browser extension and the desktop app in
[multiwarden/clients](https://github.com/multiwarden/clients), the Android app in
[multiwarden/android](https://github.com/multiwarden/android) and the iOS app in
[multiwarden/ios](https://github.com/multiwarden/ios). The three share no code, so a feature behaves the same everywhere only if every platform builds it
against the same description. This folder is that description.

| File                                       | Contents                                                                       |
| ------------------------------------------ | ------------------------------------------------------------------------------ |
| [parity.md](parity.md)                     | Which feature is done, in progress or planned on which platform.               |
| [features/](features/)                     | One page per feature: what the user sees and the rules every platform follows. |
| [process.md](process.md)                   | How a feature moves from idea to release: issues, the board and release notes. |
| [platform-templates/](platform-templates/) | Files to copy into each platform repository (issue form, PR template lines).   |
| [scripts/](scripts/)                       | `feature-notes.sh`, which adds spec links to a platform's release notes.       |

## Features

| ID                                                               | Feature                                        |
| ---------------------------------------------------------------- | ---------------------------------------------- |
| [`multi-account-autofill`](features/multi-account-autofill.md)   | Autofill from every unlocked account           |
| [`page-load-account`](features/page-load-account.md)             | Choosing the account for autofill on page load |
| [`save-account-picker`](features/save-account-picker.md)         | Choosing the account when saving a login       |
| [`multi-account-passkeys`](features/multi-account-passkeys.md)   | Passkeys from every unlocked account           |
| [`multi-account-totp`](features/multi-account-totp.md)           | TOTP codes from the item's own account         |
| [`account-labels`](features/account-labels.md)                   | Every screen says which account it uses        |
| [`combined-vault`](features/combined-vault.md)                   | One vault list for every unlocked account      |
| [`multiwarden-settings`](features/multiwarden-settings.md)       | Multiwarden's own settings page                |
| [`hide-premium-notices`](features/hide-premium-notices.md)       | Option to hide Premium upgrade notices         |
| [`side-by-side-install`](features/side-by-side-install.md)       | Installs next to the official Bitwarden app    |
| [`vault-health`](features/vault-health.md)                       | Password health of every account together      |
| [`item-sort`](features/item-sort.md)                             | Sorting the vault list by date or name         |
| [`vault-tidy`](features/vault-tidy.md)                           | Merging duplicate logins, in Health            |
| [`wildcard-domains`](features/wildcard-domains.md)               | Wildcards in blocked and excluded site lists   |
| [`compact-layout`](features/compact-layout.md)                   | A denser layout option                         |
| [`account-names`](features/account-names.md)                     | Your own name for each account                 |
| [`account-autofill-choice`](features/account-autofill-choice.md) | Accounts that websites don't suggest           |
| [`preferred-account`](features/preferred-account.md)             | The account last used on a site comes first    |
| [`move-between-accounts`](features/move-between-accounts.md)     | Copying or moving an item to another account   |

The ID is the file name. It never changes once a feature has shipped somewhere, because issues,
pull requests and release notes refer to it.

## Before adding a feature

Check that Bitwarden's own app on that platform doesn't already do it, and don't build a second
way to do the same thing: every extra option is one more thing to understand and to keep working
through upstream syncs. Check too that the screen a feature sits on is one people see; Multiwarden
keeps some of Bitwarden's unfinished layouts switched off.

Withdrawn: [`folder-shortcuts`](features/folder-shortcuts.md).

## Writing a feature page

Copy [features/\_template.md](features/_template.md). Describe behaviour from the user's side and
as rules ("an update goes to the login's own account"), not as code: the code differs per
platform. Platform-specific details go under **Platform notes**. When a platform finds a rule
that can't work there, change the page in the same pull request that adds the platform note, so
the page stays the single description.

## Same names, text and translations everywhere

A feature should read the same on every platform, not only behave the same.

1. **Names.** What the user sees is named as on its feature page (for example **Combined**, not
   "All accounts"). A new name goes on the feature page first.
2. **English text.** A string shared between platforms uses the browser extension's English text.
   The extension's message key is the reference: the desktop app uses the same key, and Android
   names it in a comment above its own string resource.
3. **Translations.** Shared strings are translated once, in multiwarden/clients
   `multiwarden/locales/`. The extension and desktop app merge them in at build time; Android
   and iOS import them with their `multiwarden/scripts/import-translations.mjs`. Platform-only strings are
   translated in that platform (`multiwarden/locales-desktop/` for the desktop app,
   `values-*/strings_multiwarden.xml` for Android).
4. **Settings.** Multiwarden's options live on one **Multiwarden** page in Settings, with the
   same sections (Accounts, Interface, Vault, About Multiwarden), the same option names and the
   same defaults ([multiwarden-settings](features/multiwarden-settings.md)).
