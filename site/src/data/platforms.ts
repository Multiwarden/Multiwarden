// Every platform Multiwarden ships on, and where its releases come from.
//
// To add a platform: add an entry here. Once its repository publishes a GitHub release whose
// tag matches `tagPattern`, it shows up as available on every page; until then `status`
// decides how it is shown ("planned" or "soon"). With only pre-releases it is shown as a test build.
//
// Store links: fill in `stores` once a listing is live. They are shown above the direct
// downloads.

export type PlatformId = "browser" | "android" | "desktop" | "ios";

export interface Variant {
  /** Stable key, used for browser detection and anchors. */
  id: string;
  label: string;
  /** Matches the release asset that belongs to this variant. */
  asset: RegExp;
  /** Short hint shown next to the download. */
  note?: string;
  /** Text of the main button when this is the suggested download; defaults to "Download for <label>". */
  button?: string;
  /** Operating system this build is the suggested download for, e.g. "windows". */
  os?: "windows" | "macos" | "linux";
}

export interface Store {
  label: string;
  url: string;
  /** Store logo shown on the button. */
  icon?: "chrome" | "obtainium" | "fdroid";
  /**
   * Variants this store serves, e.g. only Chromium browsers for the Chrome Web Store. When the
   * visitor's browser is detected and not listed, the store is hidden in favour of the direct
   * download. Leave out to always show it.
   */
  for?: string[];
}

// "Get it on Obtainium" link. Obtainium installs the APK from the GitHub release and updates it
// whenever a new release is published. The redirect page opens Obtainium with the app config
// below, or offers to install Obtainium first. https://wiki.obtainium.imranr.dev/deep_links/
const obtainiumConfig = {
  id: "com.multiwarden.android",
  url: "https://github.com/multiwarden/android",
  author: "Multiwarden",
  name: "Multiwarden",
};
export const obtainiumUrl =
  "https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/" + encodeURIComponent(JSON.stringify(obtainiumConfig));

// Add-repository link for Multiwarden's own F-Droid repository (built by fdroid/build.sh). F-Droid,
// Droid-ify and Neo Store open it; the fingerprint is the repository signing key's.
export const fdroidRepoUrl =
  "https://multiwarden.com/fdroid/repo?fingerprint=6C008E322F4F321EB41A3FB7A55AB357F4898E3B1E2F0A51E9B6505D8D24241A";

export interface Platform {
  /** Shown while no release exists, e.g. what it is waiting on. */
  roadmap?: string;
  id: PlatformId;
  name: string;
  /** One line under the name. */
  blurb: string;
  /** Shown while no release exists. */
  status: "soon" | "planned";
  /** `owner/name` of the GitHub repository whose releases belong to this platform. */
  repo?: string;
  /** Which tags in `repo` are this platform's releases. */
  tagPattern?: RegExp;
  /**
   * When several platforms share a repository, a release only counts for this platform if it
   * has an asset matching this pattern.
   */
  releaseAsset?: RegExp;
  variants: Variant[];
  stores: Store[];
  /** Install steps for direct downloads, as HTML. */
  install?: string[];
  /** Title of the install steps; defaults to "How to install". */
  installTitle?: string;
}

export const platforms: Platform[] = [
  {
    id: "browser",
    name: "Browser extension",
    blurb: "Chrome, Edge, Opera, Brave, Vivaldi, Firefox and Safari",
    status: "soon",
    repo: "multiwarden/clients",
    // Multiwarden's extension releases are tagged v<bitwarden version>.<release>, e.g.
    // v2026.11.0.2. Upstream tags (browser-v…, desktop-v…) don't match.
    tagPattern: /^v\d/,
    variants: [
      {
        id: "chrome",
        label: "Chrome",
        asset: /^multiwarden-chrome-.*\.zip$/,
        note: "Also Brave and Vivaldi",
      },
      { id: "edge", label: "Edge", asset: /^multiwarden-edge-.*\.zip$/ },
      { id: "opera", label: "Opera", asset: /^multiwarden-opera-.*\.zip$/ },
      { id: "firefox", label: "Firefox", asset: /^multiwarden-firefox-.*\.zip$/ },
      {
        id: "safari",
        label: "Safari",
        asset: /^multiwarden-safari-.*\.zip$/,
        note: "Unsigned test build for macOS",
      },
    ],
    stores: [
      {
        label: "Chrome Web Store",
        icon: "chrome",
        url: "https://chromewebstore.google.com/detail/multiwarden-multi-account/cdigmfigoadangkckfadcmhabplleakc",
        for: ["chrome", "edge", "opera"],
      },
    ],
    installTitle: "Installing from a .zip",
    install: [
      "Download the package for your browser and unzip it.",
      "Chromium browsers: open the extensions page, turn on <em>Developer mode</em> and choose <em>Load unpacked</em>. Firefox: open <code>about:debugging</code> and choose <em>Load Temporary Add-on</em> (Firefox removes it again when it restarts).",
      "Turn off the official Bitwarden extension, then sign in to and unlock your accounts.",
    ],
  },
  {
    id: "android",
    name: "Android",
    blurb: "Phones and tablets",
    status: "soon",
    repo: "multiwarden/android",
    tagPattern: /^v\d/,
    // Releases ship one APK per CPU type plus a universal one. The first one a release has is
    // suggested; Obtainium picks the right one by itself.
    variants: [
      {
        id: "arm64-v8a",
        label: "Most phones",
        asset: /-arm64-v8a\.apk$/,
        note: "arm64-v8a",
        button: "Download APK",
      },
      { id: "armeabi-v7a", label: "Older 32-bit phones", asset: /-armeabi-v7a\.apk$/, note: "armeabi-v7a" },
      { id: "x86_64", label: "Chromebooks and emulators", asset: /-x86_64\.apk$/, note: "x86_64" },
      {
        id: "universal",
        label: "Any device",
        asset: /^multiwarden-[\d.]+\.apk$/,
        note: "Universal, larger download",
        button: "Download APK",
      },
    ],
    stores: [
      { label: "Get it on Obtainium", url: obtainiumUrl, icon: "obtainium" },
      { label: "Add to F-Droid", url: fdroidRepoUrl, icon: "fdroid" },
    ],
    install: [
      "Easiest: tap <em>Get it on Obtainium</em> on your phone, or <em>Add to F-Droid</em> if you use F-Droid, Droid-ify or Neo Store. Either keeps Multiwarden up to date.",
      "Or download the APK on your phone and open it. Allow installing from your browser when Android asks.",
      "In Android's settings, choose <em>Multiwarden</em> as the autofill service.",
    ],
  },
  {
    id: "desktop",
    name: "Desktop",
    blurb: "Windows, macOS and Linux",
    status: "soon",
    // The desktop app is released together with the extension, from the same repository.
    repo: "multiwarden/clients",
    tagPattern: /^v\d/,
    releaseAsset: /^Multiwarden-.*\.(exe|dmg|zip|AppImage|deb)$/,
    variants: [
      {
        id: "windows",
        label: "Windows",
        asset: /^Multiwarden-.*-Setup\.exe$/,
        note: "Installer",
        os: "windows",
      },
      {
        id: "windows-portable",
        label: "Windows portable",
        asset: /^Multiwarden-.*-Portable\.exe$/,
        note: "No installation",
      },
      {
        id: "macos",
        label: "macOS",
        asset: /^Multiwarden-.*-mac-universal\.dmg$/,
        note: "Apple silicon and Intel",
        os: "macos",
      },
      {
        id: "linux-appimage",
        label: "Linux AppImage",
        asset: /^Multiwarden-.*\.AppImage$/,
        os: "linux",
      },
      {
        id: "linux-deb",
        label: "Linux .deb",
        asset: /^Multiwarden-.*\.deb$/,
        note: "Debian and Ubuntu",
      },
    ],
    stores: [],
    install: [
      "Download the installer for your system and run it. Bitwarden's desktop app can stay installed: Multiwarden keeps its own data.",
      "Windows: the installer is not signed yet, so SmartScreen asks first; choose <em>More info</em> and <em>Run anyway</em>. macOS: the app is not notarized yet, so right-click it and choose <em>Open</em> the first time.",
      "Sign in to and unlock your accounts. The Windows installer and the AppImage update themselves; the other versions tell you when a new one is out.",
    ],
  },
  {
    id: "ios",
    name: "iOS",
    blurb: "iPhone and iPad",
    status: "soon",
    repo: "multiwarden/ios",
    tagPattern: /^v\d/,
    variants: [
      {
        id: "ipa",
        label: "iPhone and iPad",
        asset: /^multiwarden-.*-unsigned\.ipa$/,
        note: "Unsigned, for sideloading",
        button: "Download IPA",
      },
      {
        id: "simulator",
        label: "iOS Simulator",
        asset: /^multiwarden-.*-simulator\.zip$/,
        note: "For testing on a Mac",
      },
    ],
    stores: [],
    install: [
      "There is no App Store or TestFlight version yet. These are unsigned test builds, for people who know how to sideload.",
      'Download the .ipa and install it with a tool that signs apps itself, such as <a class="underline underline-offset-2" href="https://sidestore.io">SideStore</a> or <a class="underline underline-offset-2" href="https://altstore.io">AltStore</a>.',
      "Features that need Apple’s approval, such as autofill and push notifications, may not work with a free Apple ID.",
    ],
  },
];

export const github = {
  org: "https://github.com/multiwarden",
  site: "https://github.com/multiwarden/multiwarden",
  issues: "https://github.com/multiwarden/clients/issues",
};
