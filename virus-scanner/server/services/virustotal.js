import axios from 'axios';
import { API_KEY } from '../config.js';

export async function getIpInfo(ip) {
  const url = `https://www.virustotal.com/api/v3/ip_addresses/${encodeURIComponent(ip)}`;
  const r = await axios.get(url, { headers: { 'x-apikey': API_KEY, accept: 'application/json' } });
  return r.data;
}
