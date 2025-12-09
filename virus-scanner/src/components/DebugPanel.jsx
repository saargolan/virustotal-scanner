import React from 'react';

export default function DebugPanel({ useProxy, proxyUrl, apiKeySet }) {
  return (
    <div style={{ marginTop: 8, color: '#666', fontSize: 12 }}>
      <div>Debug: useProxy={String(useProxy)}, proxyUrl={proxyUrl}</div>
      <div>Debug: VITE_VT_API_KEY set={String(Boolean(apiKeySet))}</div>
    </div>
  );
}
