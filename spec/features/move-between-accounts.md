# Copy or move items between accounts

**ID:** `move-between-accounts` · **Status:** see [parity](../parity.md)

## What the user gets

"Copy or move to account" in an item's menu, when another account is unlocked. It works between
servers too.

## Rules

1. The item is decrypted on the device and stored as a new personal item with the other account's
   key. Passkeys, attachments, custom fields and password history go along. Folders don't.
2. After storing it, the copy is read back from the server and compared with the original,
   attachments included.
3. A move puts the original in the trash, never deletes it, and only after rule 2 succeeded and
   the original has not changed on the server in the meantime.
4. When a step fails, the new copy is removed and the original stays as it was. The user is told
   if an incomplete copy could not be removed.
5. Items of an organization can only be copied, and only by someone who may clone them.
6. Accounts whose organization forbids personal items, or this type of item, are not offered.
7. An item that asks for the master password again asks for it first.

## Platform notes

### Browser extension

`libs/angular/src/multiwarden/transfer/`
([clients#58](https://github.com/multiwarden/clients/pull/58)).
