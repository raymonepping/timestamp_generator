# Changelog

## 0.1.0

- Add the `generate_timestamp` command and `stamp` as a short alias.
- Pick random times between 09:00 and 16:00 CET, never on a quarter hour.
- Pick several times at once, sorted and spread out (`-5`, `--gap`).
- Pick times that mean something with `--meaning` (13:37, 15:14, palindromes), spaced by `--gap` too.
- Copy the times to the clipboard by default, with `--print` for pipelines.
