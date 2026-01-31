
import fs from 'fs';
import path from 'path';
import cron from 'node-cron';
import sendPromotionalMail from '../utils/promotionalMail.js';
import productPages from '../data/productPages.js';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const filePath = path.join(__dirname, '../data/CookiesData.json');

const SIXTY_SECONDS = 60; // timeSpent is in seconds, not milliseconds
const ONE_DAY = 24 * 60 * 60 * 1000;
//const ONE_DAY = 0; //test mode

//cron.schedule('* * * * *', async () => { //test mode
cron.schedule('0 * * * *', async () => {
  if (!fs.existsSync(filePath)) return;

  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  const now = Date.now();

  for (let entry of data) {
    const entryTime = new Date(entry.timestamp).getTime();
    console.log('🔄 Promo cron running at', new Date().toISOString());
    if (
      entry.email &&
      !entry.emailSent &&
      productPages.includes(entry.page) &&
      entry.timeSpent >= SIXTY_SECONDS &&
      now - entryTime >= ONE_DAY
    ) {
      try {
        await sendPromotionalMail(entry.email, entry.page);
        console.log(' Sending promo mail to:', entry.email);
        entry.emailSent = true;
        console.log(' Promo mail sent & marked as sent');
      } catch (error) {
        console.error(' Failed to send email to', entry.email, ':', error.message);
      }
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
});


export default {};
