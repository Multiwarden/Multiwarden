// The made-up accounts and logins behind the keyhole on the home page. Every account has its
// own tint of the Multiwarden indigo.

export const accounts = [
  { id: "personal", name: "Personal", colour: "var(--color-brand-200)" },
  { id: "work", name: "Work", colour: "var(--color-brand-300)" },
  { id: "family", name: "Family", colour: "var(--color-white)" },
  { id: "studio", name: "Studio", colour: "var(--color-brand-100)" },
] as const;

export type AccountId = (typeof accounts)[number]["id"];

/** The services' own logos, from src/logos. */
export type LogoId =
  "github" | "netflix" | "notion" | "youtube" | "slack" | "airbnb" | "dribbble" | "reddit" | "spotify";

// Neighbouring rows belong to different accounts, so the stripes stay visible. Coloured logos go on
// the lighter tints, black ones on the darker.
export const logins: { name: string; logo: LogoId; account: AccountId }[] = [
  { name: "GitHub", logo: "github", account: "personal" },
  { name: "GitHub", logo: "github", account: "work" },
  { name: "Netflix", logo: "netflix", account: "family" },
  { name: "Notion", logo: "notion", account: "studio" },
  { name: "YouTube", logo: "youtube", account: "personal" },
  { name: "Slack", logo: "slack", account: "work" },
  { name: "Airbnb", logo: "airbnb", account: "family" },
  { name: "Dribbble", logo: "dribbble", account: "studio" },
  { name: "Reddit", logo: "reddit", account: "personal" },
  { name: "Spotify", logo: "spotify", account: "family" },
];
