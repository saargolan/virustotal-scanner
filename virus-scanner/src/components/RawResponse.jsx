import React from 'react';

export default function RawResponse({ ipInfo }) {
  return (
    <div style={{ marginTop: 12 }}>
      <strong>Raw Response</strong>
      <pre style={{ maxHeight: 400, overflow: 'auto', background: '#f6f6f6', padding: 8 }}>{JSON.stringify(ipInfo, null, 2)}</pre>
    </div>
  );
}
