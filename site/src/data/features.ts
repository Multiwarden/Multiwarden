// What works where, for the download page. Mirrors the parity table in ../spec/parity.md: update both
// in the same pull request when a status changes.
//
// true: released · "soon": in progress · false: planned · null: doesn't apply to the platform.

import type { PlatformId } from "./platforms";

export type Support = true | "soon" | false | null;

export interface Feature {
  name: string;
  /** One line, shown under the name. */
  detail: string;
  support: Record<PlatformId, Support>;
  /** Short caveat per platform, shown next to the mark. */
  notes?: Partial<Record<PlatformId, string>>;
}

export const features: Feature[] = [
  {
    name: "Autofill from every unlocked account",
    detail: "Suggestions from all your vaults, each labelled with its account.",
    support: { browser: true, android: true, desktop: false, ios: true },
    notes: { ios: "accounts that Face ID or Touch ID can unlock" },
  },
  {
    name: "Combined vault",
    detail: "Every account's items in one list, or switch to a single vault.",
    support: { browser: true, android: true, desktop: true, ios: true },
  },
  {
    name: "Choose the account when saving",
    detail: "Pick where a new login goes; Multiwarden remembers it per site.",
    support: { browser: true, android: true, desktop: null, ios: true },
  },
  {
    name: "Passkeys from every account",
    detail: "Sign in with a passkey from any unlocked account.",
    support: { browser: true, android: true, desktop: false, ios: true },
  },
  {
    name: "Verification codes from the right account",
    detail: "TOTP codes come from the account the login belongs to.",
    support: { browser: true, android: true, desktop: true, ios: true },
  },
  {
    name: "Health and clean-up",
    detail:
      "Find weak, reused and exposed passwords, and merge duplicate logins.",
    support: { browser: true, android: true, desktop: true, ios: true },
  },
  {
    name: "Copy and move items between accounts",
    detail: "With passkeys and attachments, even between two servers.",
    support: { browser: true, android: "soon", desktop: "soon", ios: "soon" },
  },
  {
    name: "Your own names for accounts",
    detail: "Call an account Work instead of its email address.",
    support: { browser: true, android: "soon", desktop: "soon", ios: "soon" },
  },
  {
    name: "Wildcard site lists",
    detail: "Match every subdomain of a site with one entry.",
    support: { browser: true, android: true, desktop: null, ios: null },
  },
  {
    name: "Installs next to Bitwarden",
    detail: "Keeps its own data, so the official app can stay.",
    support: { browser: true, android: true, desktop: true, ios: true },
  },
];
