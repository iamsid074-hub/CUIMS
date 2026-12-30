import React, { useState } from 'react';
import { Search, Copy, Check, Megaphone, Mail } from 'lucide-react';
import { MESSAGES, ANNOUNCEMENTS } from '../data/mockData';

export default function MessagesScreen({ initialTab = 'messages' }) {
  const [tab, setTab] = useState(initialTab);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const filteredNotices = ANNOUNCEMENTS.filter((a) => {
    const matchCat = category === 'All' || a.category === category;
    const matchQuery =
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.summary.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div style={{ padding: '4px 18px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Unified Inbox Switch */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          padding: 4,
          borderRadius: 14,
          background: 'var(--surface)',
          border: '1px solid var(--border)',
        }}
      >
        {[
          { id: 'messages', label: 'Messages (1)', icon: Mail },
          { id: 'announcements', label: 'Notices (4)', icon: Megaphone },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              height: 36,
              borderRadius: 10,
              border: 'none',
              background: tab === t.id ? 'var(--brand)' : 'transparent',
              color: tab === t.id ? '#fff' : 'var(--text-secondary)',
              fontSize: 12.5,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          height: 44,
          padding: '0 14px',
          borderRadius: 14,
          background: 'var(--surface)',
          border: '1px solid var(--border)',
        }}
      >
        <Search size={16} color="var(--text-muted)" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={tab === 'messages' ? 'Search messages...' : 'Search announcements...'}
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            color: 'var(--text-primary)',
            fontSize: 13.5,
          }}
        />
      </div>

      {tab === 'messages' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {MESSAGES.map((m) => (
            <div
              key={m.id}
              className="card"
              style={{ padding: 16, borderLeft: '3.5px solid var(--brand)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                <span className="pill" style={{ background: 'var(--brand-soft)', color: 'var(--brand)' }}>
                  {m.tag}
                </span>
                <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{m.time}</span>
              </div>
              <div className="font-display" style={{ fontSize: 15, fontWeight: 700 }}>
                {m.title}
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 6, lineHeight: 1.5 }}>
                {m.body}
              </p>
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}>
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(m.body);
                    setCopiedId(m.id);
                    setTimeout(() => setCopiedId(null), 1500);
                  }}
                  className="pill"
                  style={{
                    border: '1px solid var(--border)',
                    background: 'var(--surface-elevated)',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                  }}
                >
                  {copiedId === m.id ? <Check size={12} color="var(--emerald)" /> : <Copy size={12} />}
                  {copiedId === m.id ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
            {['All', 'Academics', 'Accounts', 'Events'].map((c) => {
              const active = category === c;
              return (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  style={{
                    padding: '6px 13px',
                    borderRadius: 999,
                    border: active ? '1px solid var(--brand)' : '1px solid var(--border)',
                    background: active ? 'var(--brand-soft)' : 'var(--surface)',
                    color: active ? 'var(--brand)' : 'var(--text-secondary)',
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {c}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {filteredNotices.map((a) => (
              <div key={a.id} className="card" style={{ padding: 15 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span className="pill" style={{ background: 'var(--surface-elevated)', color: 'var(--text-secondary)' }}>
                    {a.category}
                  </span>
                  {a.isNew && (
                    <span className="pill" style={{ background: 'var(--brand)', color: '#fff', fontSize: 10 }}>
                      NEW
                    </span>
                  )}
                </div>
                <div className="font-display" style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.35 }}>
                  {a.title}
                </div>
                <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 6, lineHeight: 1.45 }}>
                  {a.summary}
                </p>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: 10,
                    paddingTop: 8,
                    borderTop: '1px solid var(--border-subtle)',
                    fontSize: 11,
                    color: 'var(--text-muted)',
                  }}
                >
                  <span>
                    {a.author} • {a.dept}
                  </span>
                  <span className="tabular">{a.date}</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
