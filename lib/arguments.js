'use strict';

function wholeNumber(arg, value) {
  if (value === undefined || !/^\d+$/.test(value)) throw new Error(`${arg} requires a whole number.`);
  return Number(value);
}

function parseArgs(args) {
  const options = { count: 1, gap: 20, meaning: false, print: false, output: null, help: false, version: false };
  let countSet = false;
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '-h' || arg === '--help') options.help = true;
    else if (arg === '--version') options.version = true;
    else if (arg === '-m' || arg === '--meaning') options.meaning = true;
    else if (arg === '--print') options.print = true;
    else if (arg === '-g' || arg === '--gap') options.gap = wholeNumber(arg, args[++i]);
    else if (arg === '-o' || arg === '--output') {
      const value = args[++i];
      if (value === undefined || value.startsWith('-')) throw new Error(`${arg} requires a file name.`);
      options.output = value;
    } else if (/^-[0-9]+$/.test(arg) || arg === '-n' || arg === '--count') {
      if (countSet) throw new Error('Provide the count only once.');
      options.count = arg.startsWith('--') || arg === '-n' ? wholeNumber(arg, args[++i]) : Number(arg.slice(1));
      countSet = true;
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }
  if (options.help || options.version) return options;
  if (options.count < 1 || options.count > 20) throw new Error('Count must be a whole number between 1 and 20.');
  if (options.gap < 1 || options.gap > 120) throw new Error('Gap must be a whole number of minutes between 1 and 120.');
  return options;
}

module.exports = { parseArgs };
