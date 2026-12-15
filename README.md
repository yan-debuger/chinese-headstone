# Read a Chinese Headstone

A free one-page tool for families reading a Chinese headstone, ancestral tablet or family register: converts Qing reign years, Republic (民國) years and stem-branch years to Western years, and lists common headstone words, surnames with their English spellings, hall names and old county names.

Everything runs in the browser; nothing you type is sent anywhere.

## Preview and check

Open `index.html` directly. The converter accepts either positional digits (`一一二`) or numbers written with units (`一百一十二`). If the number exceeds the selected reign, it shows a warning in place of a year. The result identifies a year, not the exact Gregorian date of an event.

Run `node --test test/years.test.cjs` with Node.js 18 or later. No installation is needed.
