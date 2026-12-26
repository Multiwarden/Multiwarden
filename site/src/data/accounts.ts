// The made-up accounts and logins behind the keyhole on the home page. Every account has its
// own tint of the Multiwarden indigo.

export const accounts = [
  { id: "personal", name: "Personal", colour: "var(--color-brand-200)" },
  { id: "work", name: "Work", colour: "var(--color-white)" },
  { id: "family", name: "Family", colour: "var(--color-brand-300)" },
  { id: "studio", name: "Studio", colour: "var(--color-brand-100)" },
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
