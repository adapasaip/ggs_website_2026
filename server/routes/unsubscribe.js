
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = express.Router();
const filePath = path.join(__dirname, '../data/CookiesData.json');

router.get('/unsubscribe', (req, res) => {
  try {
    const email = (req.query.email || '').trim().toLowerCase();

    if (!email) {
      return res.status(400).send('<h2>Missing email</h2>');
    }

    // Read file safely
    let data = [];
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf-8').trim();
      data = raw ? JSON.parse(raw) : [];
    }

    const before = data.length;

    // Remove all entries that match this email
    data = data.filter((entry) => (entry.email || '').toLowerCase() !== email);

    const removed = before - data.length;

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    // Show simple confirmation page
    res.status(200).send(`
      <div style="font-family:Arial;padding:24px;">
        <h2>Unsubscribed ✅</h2>
        <p><b>${email}</b> has been removed from promotional emails.</p>
        <p>Entries removed: <b>${removed}</b></p>
        <p><a href="https://gagellan.aigagellan.com">Back to website</a></p>
      </div>
    `);
  } catch (err) {
    console.error('Unsubscribe error:', err);
    res.status(500).send('<h2>Something went wrong</h2>');
  }
});

export default router;
