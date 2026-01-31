
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = express.Router();
const filePath = path.join(__dirname, '../data/CookiesData.json');

router.post('/track', (req, res) => {
  const data = req.body;

  const fileData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

  // 🔑 Resolve email for this visitor
  let resolvedEmail = data.email || null;

  // Inherit email from past records if not provided
  if (!resolvedEmail) {
    const existing = fileData.find(
      e => e.visitor_id === data.visitor_id && e.email
    );

    if (existing) {
      resolvedEmail = existing.email;
    }
  }

  // 🔁 If email is submitted, update ALL past records for this visitor
  if (data.email) {
    for (let entry of fileData) {
      if (entry.visitor_id === data.visitor_id) {
        entry.email = data.email;
      }
    }
  }


  const flatData = {
    visitor_id: data.visitor_id,
    eventType: data.eventType,
    timestamp: data.timestamp,
    userAgent: data.userAgent,
    ...(data.eventData || {}),
    page: data.eventData?.pageName || data.page,
    email: resolvedEmail,
    emailSent: false,
    timeSpent: data.timeSpent || 0
  };

  // ⏱️ Update logic
  if (data.eventType === 'page_time_spent') {
    let found = false;

    for (let i = fileData.length - 1; i >= 0; i--) {
      if (
        fileData[i].visitor_id === flatData.visitor_id &&
        fileData[i].page === flatData.page
      ) {
        fileData[i].timeSpent = flatData.timeSpent;
        fileData[i].timestamp = flatData.timestamp;
        fileData[i].email = resolvedEmail ?? fileData[i].email;
        found = true;
        break;
      }
    }

    if (!found) {
      fileData.push(flatData);
    }
  } else {
    fileData.push(flatData);
  }

  fs.writeFileSync(filePath, JSON.stringify(fileData, null, 2));
  res.status(200).json({ success: true });
});


export default router;
