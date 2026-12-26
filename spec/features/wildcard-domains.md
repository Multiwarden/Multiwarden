# Wildcard site lists

**ID:** `wildcard-domains` · **Status:** see [parity](../parity.md)

## What the user gets

Lists of sites where Multiwarden should not autofill or offer to save accept wildcards such as
`*.example.com`, and an entry no longer matches unrelated sites that merely end with it.

## Rules

1. An entry matches the hostname itself and its subdomains only: `example.com` matches
   `login.example.com` but not `badexample.com`. An entry with a leading dot (`.lan`) still
   matches as a suffix.
2. `*` is a wildcard, for example `*.internal.example.com`, `192.168.*` or `dev-*.example.com`.
3. What the user types is stored lowercase, without scheme or path.

## Platform notes

### Browser extension

"Block autofill" and "Excluded domains" in Settings → Notifications and Autofill
(`libs/common/src/multiwarden/domain-patterns.ts`,
[clients#33](https://github.com/multiwarden/clients/pull/33)).

### Android

Settings → Autofill → Block autofill: website entries match subdomains on http and https alike,
and `*` works in hosts and package names (`androidapp://com.example.*`). An entry with a path
still matches exactly ([android#23](https://github.com/multiwarden/android/pull/23)).

### Desktop

The desktop app has no site lists.

### iOS

Not applicable: Bitwarden's iOS app has no list of sites to skip.
