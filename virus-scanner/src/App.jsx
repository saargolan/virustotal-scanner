import { useState } from 'react';
import { getIpInfo } from './lib/api.js';
import IpForm from './components/IpForm.jsx';
import DebugPanel from './components/DebugPanel.jsx';
import IpSummary from './components/IpSummary.jsx';
import RawResponse from './components/RawResponse.jsx';
import './App.css';

function App() {
  const [target, setTarget] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [ipInfo, setIpInfo] = useState(null);

  const apiKey = import.meta.env.VITE_VT_API_KEY;
  const useProxy = import.meta.env.VITE_USE_PROXY === 'true';
  const proxyUrl = import.meta.env.VITE_PROXY_URL || 'http://localhost:3001';

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setError(null);
    setIpInfo(null);
    if (!target) return setError('Please enter an IP address');

    if (!useProxy && !apiKey) {
      return setError('VITE_VT_API_KEY is not set. Add it to .env and restart dev server, or set VITE_USE_PROXY=true to use the server proxy.');
    }

    setLoading(true);
    try {
      const data = await getIpInfo(target);
      setIpInfo(data);
    } catch (err) {
      const resp = err?.response;
      if (resp && resp.data) {
        setError(`VT Error ${resp.status}: ${JSON.stringify(resp.data)}`);
      } else {
        setError(String(err.message || err));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-root">
      <div className="card">
        <div className="header">
          <h1 className="title">VirusTotal IP Checker</h1>
        </div>

        <div className="form-row">
          <IpForm target={target} setTarget={setTarget} onSubmit={handleSubmit} loading={loading} />
        </div>

        {error && <div style={{ color: 'crimson', marginTop: 12 }}>{error}</div>}

        <div className="debug"><DebugPanel useProxy={useProxy} proxyUrl={proxyUrl} apiKeySet={apiKey} /></div>

        {ipInfo && (
          <div className="section">
            <h3>IP Info</h3>
            <IpSummary ipInfo={ipInfo} target={target} />
            <div className="pre"><RawResponse ipInfo={ipInfo} /></div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;