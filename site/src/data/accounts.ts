// The made-up accounts and logins behind the keyhole on the home page.

// Every account has an avatar in its own shade of the Multiwarden indigo. As in the apps, each
// login carries the avatar of its account.
export const accounts = [
  { id: "personal", name: "Personal", initials: "PE", colour: "var(--color-brand-500)", text: "#fff" },
  { id: "work", name: "Work", initials: "WO", colour: "var(--color-brand-900)", text: "#fff" },
  { id: "family", name: "Family", initials: "FA", colour: "var(--color-brand-300)", text: "var(--color-ink)" },
  { id: "school", name: "School", initials: "SC", colour: "var(--color-brand-100)", text: "var(--color-ink)" },
] as const;

export type Account = (typeof accounts)[number];

/** The services' own icons, from src/logos. */
export type LogoId = "github" | "netflix" | "figma" | "gmail" | "slack" | "airbnb" | "notion" | "paypal" | "spotify";

export const logins: { name: string; username: string; logo: LogoId; account: Account["id"] }[] = [
  { name: "GitHub", username: "samdevries", logo: "github", account: "personal" },
  { name: "GitHub", username: "sam-studiolumen", logo: "github", account: "work" },
  { name: "Netflix", username: "familydevries", logo: "netflix", account: "family" },
  { name: "Figma", username: "s.devries", logo: "figma", account: "school" },
  { name: "Gmail", username: "samdevries", logo: "gmail", account: "personal" },
  { name: "Slack", username: "sam", logo: "slack", account: "work" },
  { name: "Airbnb", username: "familydevries", logo: "airbnb", account: "family" },
  { name: "Notion", username: "s.devries", logo: "notion", account: "school" },
  { name: "PayPal", username: "samdevries", logo: "paypal", account: "personal" },
  { name: "Spotify", username: "familydevries", logo: "spotify", account: "family" },
];
