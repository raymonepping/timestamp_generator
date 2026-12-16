# Changelog

## 0.2.1

- `--meaning` uses each meaning at most once per set: one palindrome, not four in a row. Up to 9 times fit at `--gap 20`, 6 at `--gap 40`.

## 0.2.0

- Add `--output FILE` (`-o`): write the times, order and meanings to a new file instead of the clipboard. It refuses to overwrite an existing file.
- Keep `--meaning` times spaced by `--gap`.
- Test the command itself, so a dropped option fails the tests; run them in CI on Node.

## 0.1.0

- Add the `generate_timestamp` command and `stamp` as a short alias.
- Pick random times between 09:00 and 16:00 CET, never on a quarter hour.
- Pick several times at once, sorted and spread out (`-5`, `--gap`).
- Pick times that mean something with `--meaning` (13:37, 15:14, palindromes), spaced by `--gap` too.
- Copy the times to the clipboard by default, with `--print` for pipelines.
