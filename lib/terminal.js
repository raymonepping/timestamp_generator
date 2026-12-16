'use strict';

const color = process.stderr.isTTY && !process.env.NO_COLOR;
const paint = (code, value) => color ? `\u001b[${code}m${value}\u001b[0m` : value;

function status(message) { process.stderr.write(`${paint(32, '✓')} ${message}\n`); }
function error(message) { process.stderr.write(`${paint(31, 'Error:')} ${message}\n`); }

module.exports = { status, error };
