// The made-up accounts and logins behind the keyhole on the home page. The addresses use domains
// that are reserved for examples (example.com, example.edu) or for sample companies (contoso.com).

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
  { name: "GitHub", username: "michiel@example.com", logo: "github", account: "personal" },
  { name: "GitHub", username: "michiel@contoso.com", logo: "github", account: "work" },
  { name: "Netflix", username: "family@example.com", logo: "netflix", account: "family" },
  { name: "Figma", username: "michiel@example.edu", logo: "figma", account: "school" },
  { name: "Gmail", username: "michiel@example.com", logo: "gmail", account: "personal" },
  { name: "Slack", username: "michiel@contoso.com", logo: "slack", account: "work" },
  { name: "Airbnb", username: "family@example.com", logo: "airbnb", account: "family" },
  { name: "Notion", username: "michiel@example.edu", logo: "notion", account: "school" },
  { name: "PayPal", username: "michiel@example.com", logo: "paypal", account: "personal" },
  { name: "Spotify", username: "family@example.com", logo: "spotify", account: "family" },
];
