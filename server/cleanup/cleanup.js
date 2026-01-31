

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const filePath = path.join(__dirname, '../data/CookiesData.json');
const DAYS_7 = 7 * 24 * 60 * 60 * 1000;

const cleanup = () => {
  const now = Date.now();
  const data = JSON.parse(fs.readFileSync(filePath));

  const filtered = data.filter(
    entry => now - new Date(entry.timestamp).getTime() < DAYS_7
  );

  fs.writeFileSync(filePath, JSON.stringify(filtered, null, 2));
};

export default cleanup;
