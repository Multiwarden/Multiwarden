# Feature parity

Status of every [feature](README.md#features) on every platform. Update the row in the same pull
request (or right after the release) that changes a status. The
[project board](process.md#the-project-board) shows the same thing per issue; this table is the
summary people read.

✅ released (first version) · 🚧 in progress · 📋 planned · ➖ not applicable

| Feature                                                                    | Browser extension | Android                                                                           | Desktop                                                              | iOS                                                               |
| -------------------------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------- |
| [Autofill from every unlocked account](features/multi-account-autofill.md) | ✅ 2026.11.0.2    | ✅ 2026.11.1.1                                                                    | 📋                                                                   | ✅ 2026.12.0.1 (other accounts only with the vault timeout Never) |
| [Account for autofill on page load](features/page-load-account.md)         | ✅ 2026.11.0.2    | ➖                                                                                | ➖                                                                   | ➖                                                                |
| [Choosing the account when saving](features/save-account-picker.md)        | ✅ 2026.11.0.2    | 📋                                                                                | ➖                                                                   | 📋                                                                |
| [Passkeys from every unlocked account](features/multi-account-passkeys.md) | ✅ 2026.11.0.2    | 📋                                                                                | 📋                                                                   | 📋                                                                |
| [TOTP from the item's own account](features/multi-account-totp.md)         | ✅ 2026.11.0.2    | ✅ 2026.11.1.1                                                                    | ✅ 2026.11.1.2                                                       | 📋                                                                |
| [Every screen says which account](features/account-labels.md)              | ✅ 2026.11.0.2    | ✅ 2026.11.1.2                                                                    | ✅ 2026.11.0.4                                                       | 📋                                                                |
| [Combined vault](features/combined-vault.md)                               | ✅ 2026.11.0.2    | ✅ 2026.11.1.2 (other accounts' items are view-only; no collections or Sends yet) | ✅ 2026.11.0.4 (organization and collection filters: active account) | 📋                                                                |
| [Multiwarden settings](features/multiwarden-settings.md)                   | ✅ 2026.11.0.2    | ✅ 2026.11.1.4                                                                    | ✅ 2026.11.0.4                                                       | 📋                                                                |
| [Hide Premium notices](features/hide-premium-notices.md)                   | ✅ 2026.11.0.2    | ✅ 2026.11.1.4                                                                    | ✅ 2026.11.0.4                                                       | 📋                                                                |
| [Installs next to Bitwarden](features/side-by-side-install.md)             | ✅ 2026.11.0.2    | ✅ 2026.11.1.1                                                                    | ✅ 2026.11.0.4                                                       | ✅ 2026.12.0.1                                                    |
| [Vault health for every account](features/vault-health.md)                 | ✅ 2026.11.0.6    | ➖                                                                                | ➖                                                                   | ➖                                                                |
| [One-click folders](features/folder-shortcuts.md)                          | ✅ 2026.11.0.6    | 📋                                                                                | ➖                                                                   | 📋                                                                |
| [Sorting the vault list](features/item-sort.md)                            | ✅ 2026.11.0.6    | 📋                                                                                | ➖                                                                   | 📋                                                                |
| [Tidy up vault](features/vault-tidy.md)                                    | ✅ 2026.11.0.6    | 📋                                                                                | ✅ 2026.11.1.2                                                       | 📋                                                                |
| [Wildcard site lists](features/wildcard-domains.md)                        | ✅ 2026.11.0.6    | ✅ 2026.11.1.4                                                                    | ➖                                                                   | ➖                                                                |
| [Compact layout](features/compact-layout.md)                               | ➖                | ➖                                                                                | ✅ 2026.11.0.6                                                       | ➖                                                                |

The extension column covers Chrome, Edge, Opera, Vivaldi, Brave and Firefox; Safari has an
unsigned build only. The desktop column covers Windows, macOS and Linux (the desktop app is built
in multiwarden/clients, so it shares the extension's sync, hook check and releases). It runs on
Electron, like Bitwarden's; a move to Tauri is planned, see
[process.md](process.md#desktop-runtime). "2026.11.0.2" is the first public GitHub release;
earlier builds were not published.

## Project infrastructure

Not features users see, but every platform needs them to keep up with Bitwarden.

| Item                                                                                                   | Browser extension               | Android                                                                        | Desktop                                                                                        | iOS |
| ------------------------------------------------------------------------------------------------------ | ------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- | --- |
| Nightly sync with Bitwarden's releases                                                                 | ✅                              | ✅                                                                             | ✅                                                                                             | ✅  |
| CI check that no `Multiwarden:` hook goes missing                                                      | ✅                              | ✅                                                                             | ✅                                                                                             | ✅  |
| Versioning: Bitwarden version plus release number                                                      | ✅                              | ✅                                                                             | ✅                                                                                             | ✅  |
| Releases from the Actions tab                                                                          | ✅                              | ✅                                                                             | ✅                                                                                             | ✅  |
| Updates                                                                                                | ✅ Chrome Web Store (automatic) | ✅ Obtainium and the [F-Droid repository](https://multiwarden.com/fdroid/repo) | ✅ in-app, from GitHub releases ([clients#30](https://github.com/multiwarden/clients/pull/30)) | 📋  |
| Spec links in release notes ([process](process.md#release-notes))                                      | ✅                              | ✅                                                                             | ✅                                                                                             | ✅  |
| Multiwarden strings in every language ([rules](README.md#same-names-text-and-translations-everywhere)) | ✅ 61 languages                 | ✅ 2026.11.1.4                                                                 | ✅ 2026.11.0.7                                                                                 | 📋  |
