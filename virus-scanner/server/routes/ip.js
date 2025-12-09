import express from 'express';
import { getIpInfo } from '../services/virustotal.js';

const router = express.Router();

router.get('/:ip', async (req, res) => {
  const ip = req.params.ip;
  if (!ip) return res.status(400).json({ error: 'ip is required' });
  try {
    // Quick private IP handling
    const privatePatterns = [/^127\./, /^10\./, /^192\.168\./, /^172\.(1[6-9]|2[0-9]|3[0-1])\./, /^::1$/];
    if (privatePatterns.some((r) => r.test(ip))) {
      return res.status(200).json({ message: 'private or loopback IP — no VirusTotal data', ip });
    }

    const data = await getIpInfo(ip);
    res.json(data);
  } catch (err) {
    const status = err?.response?.status || 500;
    const data = err?.response?.data || { error: 'Request failed', detail: String(err.message) };
    console.error('IP lookup error', err.message);
    res.status(status).json(data);
  }
});

export default router;
