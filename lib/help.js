'use strict';

function help() {
  return `generate_timestamp: random times between 09:00 and 16:00 CET for scheduled posts\n\n` +
    `Usage:\n  generate_timestamp [-COUNT] [options]\n\n` +
    `Examples:\n  generate_timestamp                    One random time, copied\n` +
    `  generate_timestamp -5                 Five times, sorted, at least 20 minutes apart\n` +
    `  generate_timestamp -5 --gap 45        Five times, at least 45 minutes apart\n` +
    `  generate_timestamp --meaning          A time that means something (13:37, 15:14, ...)\n` +
    `  generate_timestamp -3 --meaning       Three times with a meaning, at least 20 minutes apart\n` +
    `  generate_timestamp -5 --print         Print to stdout instead of copying\n` +
    `  generate_timestamp -6 -m -o times.txt  Write to a new file instead of copying\n\n` +
    `Options:\n` +
    `  -N                         How many times (1-20; default 1)\n` +
    `  -n, --count N              How many times\n` +
    `  -g, --gap N                Minutes between times (1-120; default 20)\n` +
    `  -m, --meaning              Pick from times that mean something, each meaning once\n` +
    `  --print                    Print instead of using the clipboard\n` +
    `  -o, --output FILE          Write to FILE instead of the clipboard (never overwrites)\n` +
    `  --version                  Show the installed version\n` +
    `  -h, --help                 Show this help\n\n` +
    `Random times never land on :00, :15, :30 or :45, so a scheduled post looks typed.\n` +
    `The clipboard gets the times only, one per line. Short alias: stamp.\n`;
}

module.exports = { help };
