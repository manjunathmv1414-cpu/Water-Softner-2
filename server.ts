import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface EnquiryRecord {
  referenceId: string;
  fullName: string;
  mobile: string;
  email: string;
  serviceRequired: string;
  location: string;
  propertyType?: string;
  message?: string;
  source: string;
  createdAt: string;
}

const recentEnquiries: EnquiryRecord[] = [];

const ALLOWED_SERVICES = new Set([
  'Water Softener Installation',
  'Routine Maintenance',
  'Resin Media Replacement',
  'Valve or Tank Repairs',
  'General Inspection',
]);

function generateReferenceId(): string {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `HL-${y}${m}${d}-${rand}`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  // Service Enquiry & CRM Forwarding Endpoint
  app.post('/api/enquiries', async (req, res) => {
    const body = req.body ?? {};
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const mobileRaw = typeof body.mobile === 'string' ? body.mobile.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const serviceRequired =
      typeof body.serviceRequired === 'string' ? body.serviceRequired.trim() : '';
    const location = typeof body.location === 'string' ? body.location.trim() : '';
    const propertyType =
      typeof body.propertyType === 'string' ? body.propertyType.trim().slice(0, 60) : undefined;
    const message =
      typeof body.message === 'string' ? body.message.trim().slice(0, 1200) : '';
    const source =
      typeof body.source === 'string' ? body.source.trim().slice(0, 40) : 'website';

    const errors: Record<string, string> = {};

    if (fullName.length < 2 || fullName.length > 120) {
      errors.fullName = 'Please enter your full name.';
    }

    const mobileDigits = mobileRaw.replace(/\D/g, '');
    if (mobileDigits.length < 10 || mobileDigits.length > 13) {
      errors.mobile = 'Please enter a valid 10-digit mobile number.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email) || email.length > 160) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!ALLOWED_SERVICES.has(serviceRequired)) {
      errors.serviceRequired = 'Please select a water softener service.';
    }

    if (location.length < 2 || location.length > 140) {
      errors.location = 'Please enter your locality or area in Bangalore.';
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        ok: false,
        message: 'Please review the highlighted fields and try again.',
        errors,
      });
      return;
    }

    const record: EnquiryRecord = {
      referenceId: generateReferenceId(),
      fullName,
      mobile: mobileRaw,
      email,
      serviceRequired,
      location,
      propertyType,
      message,
      source,
      createdAt: new Date().toISOString(),
    };

    recentEnquiries.unshift(record);
    if (recentEnquiries.length > 200) {
      recentEnquiries.pop();
    }

    // Optional CRM Webhook forwarding when configured via environment variable
    const webhookUrl = process.env.CRM_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
        });
      } catch (err) {
        console.error('CRM webhook forwarding error:', err);
      }
    }

    res.status(201).json({
      ok: true,
      referenceId: record.referenceId,
      message:
        'Your service request has been recorded. Our Bangalore service desk will reach out to discuss your water softener requirements.',
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`HydroLine Softening server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
