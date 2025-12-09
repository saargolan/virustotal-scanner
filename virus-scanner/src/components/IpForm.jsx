import React from 'react';

export default function IpForm({ target, setTarget, onSubmit, loading }) {
  return (
    <form onSubmit={onSubmit} style={{ marginBottom: 8 }}>
      <input
        type="text"
        placeholder="1.2.3.4"
        value={target}
        onChange={(e) => setTarget(e.target.value)}
        style={{ width: 400, padding: 8 }}
        disabled={loading}
      />
      <button type="submit" disabled={loading} style={{ marginLeft: 8, padding: '8px 12px' }}>
        {loading ? 'Checking...' : 'Check IP'}
      </button>
    </form>
  );
}
