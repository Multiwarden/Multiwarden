<p align="center"><img src="logo/logo512.png" width="112" alt="Multiwarden"></p>

<h1 align="center">Multiwarden</h1>

<p align="center">
  All your vaults, working as one.
</p>

<p align="center">
  <a href="https://multiwarden.com">Website</a> ·
  <a href="https://multiwarden.com/download/">Download</a> ·
  <a href="https://multiwarden.com/releases/">Releases</a> ·
  <a href="spec/parity.md">Features per platform</a>
</p>

---

Multiwarden is an unofficial fork of the Bitwarden apps for people with more than one account.
Bitwarden's apps work with one account at a time; in Multiwarden every unlocked account takes part.
It is available as a browser extension, an Android app and a desktop app, with an iOS app in
testing.

> [!NOTE]
> Multiwarden is experimental. It is not audited and not supported by Bitwarden.

This repository holds the website, the brand material and the feature spec. The apps live in their
own [repositories](#repositories).

## What it does

- **Autofill from every account.** Suggestions come from all unlocked vaults, each labelled with its
  account. You can leave an account out, and the one you last used on a site comes first.
- **Combined vault.** Every account's items in one list, or switch to a single vault.
- **Choose where to save.** Pick the account for a new login; Multiwarden remembers it per site.
- **Passkeys and verification codes.** Both come from the account they belong to, without switching.
- **Health.** Finds exposed, weak and reused passwords in every account, and merges duplicate logins.
- **Copy and move items** between accounts, even between two servers.
- **Your own account names**, such as Work instead of an email address.
- **Installs next to Bitwarden**, with its own data.

Autofill and passkeys are not in the desktop app yet. The [feature parity table](spec/parity.md)
lists what works on which platform and since which version.

## Get Multiwarden

| Platform                               | Where to get it                                                                                                                                                                                                                                                                                                                                                               |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chrome, Edge, Opera, Brave and Vivaldi | [Chrome Web Store](https://chromewebstore.google.com/detail/multiwarden-multi-account/cdigmfigoadangkckfadcmhabplleakc)                                                                                                                                                                                                                                                       |
| Firefox                                | [Download](https://multiwarden.com/download/); a temporary add-on, which Firefox removes when it restarts                                                                                                                                                                                                                                                                     |
| Safari                                 | [Download](https://multiwarden.com/download/); an unsigned test build for macOS                                                                                                                                                                                                                                                                                               |
| Android                                | [Obtainium](https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22com.multiwarden.android%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fmultiwarden%2Fandroid%22%2C%22author%22%3A%22Multiwarden%22%2C%22name%22%3A%22Multiwarden%22%7D), [F-Droid repository](#f-droid-repository) or [APK](https://github.com/multiwarden/android/releases/latest) |
| Windows, macOS and Linux               | [Download](https://multiwarden.com/download/); not signed yet, so Windows and macOS ask for confirmation the first time                                                                                                                                                                                                                                                       |
| iPhone and iPad                        | [Unsigned test builds](https://github.com/multiwarden/ios/releases) for sideloading; not in the App Store or TestFlight                                                                                                                                                                                                                                                       |

In a browser, turn off the official Bitwarden extension while you use Multiwarden, so the two don't
compete for the same fields.

## Repositories

| Repository                                                            | Contents                                                       |
| --------------------------------------------------------------------- | -------------------------------------------------------------- |
| [multiwarden/clients](https://github.com/multiwarden/clients)         | The browser extension and the desktop app                      |
| [multiwarden/android](https://github.com/multiwarden/android)         | The Android app                                                |
| [multiwarden/ios](https://github.com/multiwarden/ios)                 | The iOS app                                                    |
| [multiwarden/multiwarden](https://github.com/multiwarden/multiwarden) | The website, brand material and feature spec (this repository) |

## In this repository

| Path                          | Contents                                                                                     |
| ----------------------------- | -------------------------------------------------------------------------------------------- |
| `site/`                       | The website, an Astro + Tailwind CSS project. Lists every platform's releases from GitHub.   |
| `logo/`                       | The logo (512 px) and the 128 px store icon.                                                 |
| `screenshots/`                | Screenshots of the extension, for the website.                                               |
| `store/screenshots/`          | Screenshots for the browser stores.                                                          |
| `.github/workflows/pages.yml` | Builds `site/` and deploys it to GitHub Pages; also rebuilds when releases change.           |
| `fdroid/`                     | The Multiwarden F-Droid repository, published at `/fdroid/repo` with the site.               |
| `spec/`                       | The feature spec every platform builds from, and the [feature parity table](spec/parity.md). |

The extension's own icons are built from `multiwarden/branding/` in
[multiwarden/clients](https://github.com/multiwarden/clients); the files in `logo/` are copies for
the website and store listings. When the logo changes there, copy `logo512.png` and
`store-icon128.png` here too.

## Website

The site is a static [Astro](https://astro.build) project in `site/`, styled with Tailwind CSS.
It has a homepage, a download page for every platform, a combined release timeline, the privacy
policy and the welcome page (`/welcome/`) that the browser extension opens after it is installed.

The design has one idea: the logo's keyhole, with every vault behind it. The colours are the
Multiwarden indigo and its tints, the same as in the apps (`site/src/styles/global.css`). Behind the
keyhole are vault entries as the apps show them (`site/src/components/VaultEntry.astro`), with the
services' own icons (`site/src/logos/`) and example data from `site/src/data/accounts.ts`. In dark
mode the indigo gets deep and the light comes from behind the keyhole. Headlines are set in Darker
Grotesque, everything else in Inter; both are self-hosted.

```sh
cd site
npm install
npm run dev      # http://localhost:4321
npm run build    # writes site/dist
```

Releases are fetched from the GitHub API when the site is built, so visitors never call the API
themselves. Set `GITHUB_TOKEN` when building locally to avoid GitHub's anonymous rate limit. The
Pages workflow rebuilds the site on every change, and checks every hour whether any release was
added or changed. An app repository can also update the site straight away by sending a
`repository_dispatch` event of type `release` to this repository.

Platforms, their repositories, download files and store links are configured in
`site/src/data/platforms.ts`. When a platform publishes its first GitHub release, it switches
from "coming soon" to available everywhere on the site; while it only has pre-releases, it is
shown as a test build. Add store links to its `stores` list once
a listing is live. The desktop app is released from multiwarden/clients together with
the extension; `releaseAsset` tells the two apart, so a release only counts as a desktop release
when it has desktop installers.

`site/CNAME` holds the custom domain; it is copied into the build together with
`logo/logo512.png`. Publishing needs GitHub Pages set to **GitHub Actions** (Settings → Pages →
Source) and the same domain entered there.

## F-Droid repository

`https://multiwarden.com/fdroid/repo` is an F-Droid repository with the latest Android release,
for people who use F-Droid, Droid-ify or Neo Store. The Pages workflow builds it with
[fdroidserver](https://gitlab.com/fdroid/fdroidserver) every time it deploys the site
(`fdroid/build.sh`): it downloads the APKs of the latest
[multiwarden/android](https://github.com/multiwarden/android/releases) release (one per CPU type;
F-Droid picks the right one), takes the listing text
and icon from that repository's `fastlane/metadata/android/`, and signs the index.

Add-repository link (also shown as a QR code on `https://multiwarden.com/fdroid/repo/`):

```
https://multiwarden.com/fdroid/repo?fingerprint=6C008E322F4F321EB41A3FB7A55AB357F4898E3B1E2F0A51E9B6505D8D24241A
```

The index is signed with the repository key from the `FDROID_KEYSTORE_BASE64` (base64-encoded
PKCS12 keystore, alias `multiwarden-fdroid`) and `FDROID_KEYSTORE_PASSWORD` secrets. Without
them the site deploys without the repository. The fingerprint above belongs to that key: keep
the keystore backed up, because a new key means everyone has to add the repository again.

## License and trademarks

Multiwarden is licensed under the [GNU GPL v3](LICENSE), like the Bitwarden code it is based
on. The GPL covers the code; under its section 7(e) it does not grant rights to use the Multiwarden name or
logo to identify other or modified versions.

Contributions, security reports and support questions follow the organization's
[contributing guide](https://github.com/multiwarden/.github/blob/main/CONTRIBUTING.md),
[security policy](https://github.com/multiwarden/.github/blob/main/SECURITY.md) and
[code of conduct](https://github.com/multiwarden/.github/blob/main/CODE_OF_CONDUCT.md).

Multiwarden is **not affiliated with, endorsed by, or supported by Bitwarden, Inc.** "Bitwarden"
is a registered trademark of Bitwarden Inc., used here only to describe compatibility.
