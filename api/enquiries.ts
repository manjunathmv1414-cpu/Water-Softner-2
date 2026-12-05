interface VercelReq {
  method?: string;
  body?: Record<string, unknown> | string;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (payload: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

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

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ ok: false, message: 'Method not allowed.' });
    return;
  }

  let parsedBody: Record<string, unknown> = {};
  if (typeof req.body === 'string') {
    try {
      parsedBody = JSON.parse(req.body);
    } catch {
      res.status(400).json({ ok: false, message: 'Invalid JSON request body.' });
      return;
    }
  } else if (req.body && typeof req.body === 'object') {
    parsedBody = req.body;
  }

  const fullName = typeof parsedBody.fullName === 'string' ? parsedBody.fullName.trim() : '';
  const mobileRaw = typeof parsedBody.mobile === 'string' ? parsedBody.mobile.trim() : '';
  const email = typeof parsedBody.email === 'string' ? parsedBody.email.trim() : '';
  const serviceRequired =
    typeof parsedBody.serviceRequired === 'string' ? parsedBody.serviceRequired.trim() : '';
  const location = typeof parsedBody.location === 'string' ? parsedBody.location.trim() : '';
  const message =
    typeof parsedBody.message === 'string' ? parsedBody.message.trim().slice(0, 1200) : '';
  const source =
    typeof parsedBody.source === 'string' ? parsedBody.source.trim().slice(0, 40) : 'website';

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

  const record = {
    referenceId: generateReferenceId(),
    fullName,
    mobile: mobileRaw,
    email,
    serviceRequired,
    location,
    message,
    source,
    createdAt: new Date().toISOString(),
  };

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
}
