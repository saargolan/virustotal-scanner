import React from 'react';

export default function IpSummary({ ipInfo, target }) {
    console.log('ipInfo in IpSummary:', ipInfo?.data?.id);
  const d = ipInfo?.data?.attributes;
  if (!d) return null;
  return (
    <div style={{ marginTop: 12 }}>
      <div><strong>IP:</strong> {ipInfo?.data?.id || target}</div>
      <div><strong>As Owner:</strong> {d.as_owner || '—'}</div>
      <div><strong>Country:</strong> {d.country || '—'}</div>
      <div><strong>Reputation:</strong> {d.reputation ?? '—'}</div>
      <div style={{ marginTop: 8 }}><strong>Last Analysis Stats:</strong></div>
      <pre style={{ background: '#f6f6f6', padding: 8 }}>{JSON.stringify(d.last_analysis_stats || {}, null, 2)}</pre>
    </div>
  );
}
