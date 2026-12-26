// The made-up accounts and logins behind the keyhole on the home page. Every account has one
// colour, used wherever the site shows that account.

export const accounts = [
  { id: "personal", name: "Personal", colour: "var(--color-lilac)" },
  { id: "work", name: "Work", colour: "var(--color-mint)" },
  { id: "family", name: "Family", colour: "var(--color-sun)" },
  { id: "studio", name: "Studio", colour: "var(--color-coral)" },
] as const;

export type AccountId = (typeof accounts)[number]["id"];

// Neighbouring rows belong to different accounts, so the stripes stay visible.
export const logins: { name: string; account: AccountId }[] = [
  { name: "GitHub", account: "personal" },
  { name: "GitHub", account: "work" },
  { name: "Netflix", account: "family" },
  { name: "Figma", account: "studio" },
  { name: "Gmail", account: "personal" },
  { name: "Slack", account: "work" },
  { name: "Disney+", account: "family" },
  { name: "Gmail", account: "studio" },
  { name: "PayPal", account: "personal" },
  { name: "Spotify", account: "family" },
];
