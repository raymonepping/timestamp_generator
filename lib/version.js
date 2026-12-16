'use strict';

const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const version = readFileSync(join(__dirname, '..', '.version'), 'utf8').trim();

module.exports = { version };
