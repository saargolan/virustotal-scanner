import app from './server/app.js';
import { PORT, API_KEY } from './server/config.js';

if (!API_KEY) {
  console.warn('Warning: VT_API_KEY not set. Set it in .env for the proxy to work.');
}

app.listen(PORT, () => {
  console.log(`VirusTotal proxy listening on http://localhost:${PORT}`);
});
