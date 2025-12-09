import axios from 'axios';

const apiKey = import.meta.env.VITE_VT_API_KEY;
const useProxy = import.meta.env.VITE_USE_PROXY === 'true';
const proxyUrl = import.meta.env.VITE_PROXY_URL || 'http://localhost:3001';

export async function getIpInfo(target) {
  if (useProxy) {
    const url = `${proxyUrl.replace(/\/$/, '')}/api/ip/${encodeURIComponent(target)}`;
    const res = await axios.get(url);
    return res.data;
  }

  const url = `https://www.virustotal.com/api/v3/ip_addresses/${encodeURIComponent(target)}`;
  const res = await axios.get(url, { headers: { 'x-apikey': apiKey, accept: 'application/json' } });
  return res.data;
}
