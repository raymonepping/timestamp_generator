'use strict';

const { spawn } = require('node:child_process');

function clipboardCommand() {
  if (process.platform === 'darwin') return { command: 'pbcopy', args: [] };
  if (process.platform === 'win32') return { command: 'clip', args: [] };
  if (process.env.WAYLAND_DISPLAY) return { command: 'wl-copy', args: [] };
  if (process.env.DISPLAY) return { command: 'xclip', args: ['-selection', 'clipboard'] };
  throw new Error('No clipboard is available. Use --print to write the times to stdout.');
}

function copyToClipboard(value) {
  const { command, args } = clipboardCommand();
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: ['pipe', 'ignore', 'ignore'] });
    child.once('error', (err) => {
      if (err.code === 'ENOENT') reject(new Error(`${command} was not found. Install a clipboard utility or use --print.`));
      else reject(new Error(`Could not start ${command}: ${err.message}`));
    });
    child.once('close', (code) => code === 0 ? resolve() : reject(new Error(`${command} could not copy to the clipboard.`)));
    child.stdin.end(value);
  });
}

module.exports = { copyToClipboard };
