# Timestamp generator

A dependency-free Node.js command that picks random times between 09:00 and 16:00 CET and copies them to your clipboard, so scheduled posts go out at times that look typed, not planned.

## Requirements

- Node.js 18 or newer
- macOS: `pbcopy` (built in)
- Windows: `clip` (built in)
- Linux: `wl-copy` for Wayland or `xclip` for X11

## Install

From this directory, run:

```sh
make install
```

This creates `~/.local/bin/generate_timestamp` and `stamp` as a shorter alias. Ensure `~/.local/bin` is on your `PATH`. To remove both commands, run `make uninstall` from this project directory.

You can also run it without installing:

```sh
./generate_timestamp -5
```

## Usage

```text
stamp                    # one random time, copied to the clipboard
stamp -5                 # five times, sorted, at least 20 minutes apart
stamp -5 --gap 45        # five times, at least 45 minutes apart
stamp --meaning          # a time that means something
stamp -3 --meaning       # three times with a meaning, at least 20 minutes apart
stamp -5 --print         # write to stdout instead
stamp -6 -m -o times.txt # write to a new file instead (never overwrites)
stamp --help
stamp --version
```

Random times never land on :00, :15, :30 or :45: a post at 10:30 looks scheduled, one at 10:37 looks typed. Several times come out sorted, so `1/5` to `5/5` match a series posted in order. The clipboard gets the times only, one per line; the terminal also shows the order and, with `--meaning`, why each time was picked.

`--meaning` picks from times such as 09:41 (every iPhone in Apple's product photos), 10:10 (every watch advert), 10:24 (a kibibyte), 13:37 (leet), 15:14 (pi) and the palindromes. Each meaning appears at most once per set, so you get one palindrome, not four. With `--gap 20`, up to 9 times fit in one day; with `--gap 40`, 6. The label says CET in winter and CEST in summer.

## Modules

- `lib/arguments.js` parses and validates command-line options.
- `lib/generator.js` picks the times and holds the list of meanings.
- `lib/clipboard.js` selects and invokes the platform clipboard utility.
- `lib/terminal.js` formats status and error messages.
- `lib/help.js` provides usage documentation.

## Checks

```sh
make test
```
