import React, { useState } from 'react';
import {
  BriefcaseMedical,
  CalendarCheck,
  Clock,
  CreditCard,
  Building2,
  MessageCircleQuestion,
  QrCode,
  Settings,
  LogOut,
  ChevronRight,
  Star,
  Calendar,
  Lock,
  Moon,
  Shield,
  Bus,
  Utensils,
} from 'lucide-react';
import { STUDENT, QUERIES } from '../data/mockData';

export function CampusHubScreen({ onNavigate, onLogout }) {
  const sections = [
    {
      title: 'Student Services',
      items: [
        { id: 'leave', label: 'Leave Application', sub: 'Duty & Medical Leave', icon: CalendarCheck, color: '#4f46e5', bg: 'rgba(79,70,229,0.12)' },
        { id: 'accounts', label: 'Accounts & Fees', sub: '₹0 Pending Dues • Paid', icon: CreditCard, color: '#16a34a', bg: 'rgba(22,163,74,0.12)' },
        { id: 'hostel', label: 'Hostel', sub: 'Allocation & Room Details', icon: Building2, color: '#d97706', bg: 'rgba(217,119,6,0.12)' },
        { id: 'queries', label: 'SRMS & Queries', sub: '3 tickets • 1 pending rating', icon: MessageCircleQuestion, color: '#0284c7', bg: 'rgba(2,132,199,0.12)' },
      ],
    },
    {
      title: 'Campus Life',
      items: [
        { id: 'virtualid', label: 'Virtual ID Card', sub: 'Digital campus pass', icon: QrCode, color: '#d9232e', bg: 'rgba(217,35,46,0.12)' },
        { id: 'events', label: 'Campus Events', sub: 'No upcoming events', icon: Calendar, color: '#7c3aed', bg: 'rgba(124,58,237,0.12)' },
        { id: 'hub', label: 'Transport & Routes', sub: 'Bus pass & timings', icon: Bus, color: '#0d9488', bg: 'rgba(13,148,136,0.12)' },
        { id: 'hub', label: 'CU Meal', sub: 'Mess menu & meal booking', icon: Utensils, color: '#db2777', bg: 'rgba(219,39,119,0.12)' },
      ],
    },
  ];

  return (
    <div style={{ padding: '4px 18px 16px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      {sections.map((sec) => (
        <div key={sec.title}>
          <div
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--text-muted)',
              marginBottom: 8,
            }}
          >
            {sec.title}
          </div>
          <div className="card" style={{ overflow: 'hidden' }}>
            {sec.items.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={() => onNavigate(item.id)}
                  style={{
                    width: '100%',
                    padding: '13px 14px',
                    background: 'transparent',
                    border: 'none',
                    borderBottom: idx < sec.items.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 11,
                      background: item.bg,
                      color: item.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="font-display" style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 1 }}>{item.sub}</div>
                  </div>
                  <ChevronRight size={17} color="var(--text-muted)" />
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div className="card" style={{ overflow: 'hidden' }}>
        <button
          onClick={() => onNavigate('settings')}
          style={{
            width: '100%',
            padding: '13px 14px',
            background: 'transparent',
            border: 'none',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            textAlign: 'left',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 11,
              background: 'var(--surface-elevated)',
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Settings size={18} />
          </div>
          <div style={{ flex: 1 }}>
            <div className="font-display" style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>
              Settings
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Dark mode, password & privacy</div>
          </div>
          <ChevronRight size={17} color="var(--text-muted)" />
        </button>

        <button
          onClick={onLogout}
          style={{
            width: '100%',
            padding: '13px 14px',
            background: 'transparent',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            textAlign: 'left',
            cursor: 'pointer',
            color: 'var(--brand)',
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 11,
              background: 'var(--brand-soft)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <LogOut size={18} />
          </div>
          <div className="font-display" style={{ fontSize: 14, fontWeight: 700 }}>
            Sign Out
          </div>
        </button>
      </div>
    </div>
  );
}

export function LeaveScreen() {
  const [selected, setSelected] = useState(null);
  const leaves = [
    {
      id: 'duty',
      title: 'Duty Leave',
      desc: 'Hackathons, sports, NCC, or official university assignments',
      icon: CalendarCheck,
      color: 'var(--indigo)',
      bg: 'var(--indigo-soft)',
      available: true,
    },
    {
      id: 'medical',
      title: 'Medical Leave',
      desc: 'Health & wellness leave with medical certificate upload',
      icon: BriefcaseMedical,
      color: 'var(--emerald)',
      bg: 'var(--emerald-soft)',
      available: true,
    },
    {
      id: 'general',
      title: 'General Leave',
      desc: 'Personal time off — launching next semester',
      icon: Clock,
      color: 'var(--text-muted)',
      bg: 'var(--surface-elevated)',
      available: false,
    },
  ];

  return (
    <div style={{ padding: '4px 18px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ background: 'var(--hero-bg)', borderRadius: 22, padding: 18, color: '#fff' }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--hero-muted)' }}>LEAVE MANAGEMENT</div>
        <h2 className="font-display" style={{ fontSize: 19, fontWeight: 700, marginTop: 2 }}>
          Apply for Leave
        </h2>
        <p style={{ fontSize: 12.5, color: 'var(--hero-muted)', marginTop: 4 }}>
          Select a leave category to submit a new request.
        </p>
      </div>

      {leaves.map((l) => {
        const Icon = l.icon;
        return (
          <button
            key={l.id}
            onClick={() => l.available && setSelected(l.id)}
            className="card"
            style={{
              padding: 15,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              textAlign: 'left',
              cursor: l.available ? 'pointer' : 'not-allowed',
              opacity: l.available ? 1 : 0.65,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 13,
                background: l.bg,
                color: l.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Icon size={20} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="font-display" style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>
                  {l.title}
                </span>
                {!l.available && (
                  <span className="pill" style={{ background: 'var(--surface-elevated)', color: 'var(--text-muted)', fontSize: 10 }}>
                    Coming Soon
                  </span>
                )}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 3 }}>{l.desc}</div>
            </div>
            {l.available && <ChevronRight size={18} color="var(--text-muted)" />}
          </button>
        );
      })}

      {selected && (
        <div className="card" style={{ padding: 16, borderColor: 'var(--brand)' }}>
          <div className="font-display" style={{ fontSize: 14.5, fontWeight: 700 }}>
            New {selected === 'duty' ? 'Duty' : 'Medical'} Leave Request
          </div>
          <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 4 }}>
            Select date range & attach supporting PDF/image to submit directly to your mentor ({STUDENT.mentor.name}).
          </p>
          <button
            onClick={() => setSelected(null)}
            style={{
              marginTop: 12,
              width: '100%',
              height: 42,
              borderRadius: 12,
              border: 'none',
              background: 'var(--brand)',
              color: '#fff',
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            Continue to Form
          </button>
        </div>
      )}
    </div>
  );
}

export function AccountsScreen() {
  return (
    <div style={{ padding: '4px 18px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ background: 'var(--hero-bg)', borderRadius: 22, padding: 18, color: '#fff' }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--hero-muted)' }}>ACCOUNT DETAILS</div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 6 }}>
          <div>
            <div style={{ fontSize: 12, color: 'var(--hero-muted)' }}>Pending Dues</div>
            <div className="tabular font-display" style={{ fontSize: 30, fontWeight: 800 }}>
              ₹0
            </div>
          </div>
          <span className="pill" style={{ background: 'rgba(22,163,74,0.22)', color: '#4ade80' }}>
            ● Fee Status: Paid
          </span>
        </div>
      </div>

      <div className="card" style={{ padding: 15, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Fees Extension Taken</div>
          <div className="font-display" style={{ fontSize: 15, fontWeight: 700, marginTop: 2 }}>No</div>
        </div>
        <span className="pill" style={{ background: 'var(--surface-elevated)', color: 'var(--text-secondary)' }}>
          Regular
        </span>
      </div>

      <div className="card" style={{ padding: 15, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Other Pending Dues</div>
          <div className="tabular font-display" style={{ fontSize: 15, fontWeight: 700, marginTop: 2 }}>₹0</div>
        </div>
        <span className="pill" style={{ background: 'var(--emerald-soft)', color: 'var(--emerald)' }}>
          Cleared
        </span>
      </div>
    </div>
  );
}

export function HostelScreen() {
  return (
    <div style={{ padding: '4px 18px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ background: 'var(--hero-bg)', borderRadius: 22, padding: 18, color: '#fff' }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--hero-muted)' }}>HOSTEL DETAILS</div>
        <h2 className="font-display" style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>
          No Hostel Allocation Found
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14 }}>
          <div style={{ padding: 10, borderRadius: 12, background: 'rgba(255,255,255,0.08)' }}>
            <div style={{ fontSize: 11, color: 'var(--hero-muted)' }}>Seater</div>
            <div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>—</div>
          </div>
          <div style={{ padding: 10, borderRadius: 12, background: 'rgba(255,255,255,0.08)' }}>
            <div style={{ fontSize: 11, color: 'var(--hero-muted)' }}>Room No</div>
            <div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>—</div>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 18, textAlign: 'center' }}>
        <Building2 size={28} color="var(--text-muted)" style={{ margin: '0 auto 8px' }} />
        <div className="font-display" style={{ fontSize: 14.5, fontWeight: 700 }}>Day Scholar / Unallocated</div>
        <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 4 }}>
          If you recently applied for hostel accommodation, allocation updates appear here automatically.
        </p>
      </div>
    </div>
  );
}

export function QueriesScreen() {
  const [rating, setRating] = useState(0);
  const [saved, setSaved] = useState(false);

  return (
    <div style={{ padding: '4px 18px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {!saved && (
        <div className="card" style={{ padding: 16, borderColor: 'var(--amber)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="pill" style={{ background: 'var(--amber-soft)', color: 'var(--amber)' }}>
              Feedback Requested
            </span>
            <span className="tabular" style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
              SW-489814
            </span>
          </div>
          <div className="font-display" style={{ fontSize: 14, fontWeight: 700, marginTop: 8 }}>
            Rate your resolved Hostel request
          </div>
          <div style={{ display: 'flex', gap: 8, margin: '12px 0' }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => setRating(n)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 2,
                }}
              >
                <Star
                  size={24}
                  fill={n <= rating ? '#f59e0b' : 'transparent'}
                  color={n <= rating ? '#f59e0b' : 'var(--text-muted)'}
                />
              </button>
            ))}
          </div>
          <button
            onClick={() => rating > 0 && setSaved(true)}
            style={{
              width: '100%',
              height: 40,
              borderRadius: 11,
              border: 'none',
              background: rating > 0 ? 'var(--brand)' : 'var(--surface-elevated)',
              color: rating > 0 ? '#fff' : 'var(--text-muted)',
              fontWeight: 600,
              fontSize: 13,
              cursor: rating > 0 ? 'pointer' : 'default',
            }}
          >
            Submit Rating
          </button>
        </div>
      )}

      {QUERIES.map((q) => (
        <div key={q.id} className="card" style={{ padding: 15 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="tabular font-display" style={{ fontSize: 13.5, fontWeight: 700 }}>
              {q.id}
            </span>
            <span className="pill" style={{ background: 'var(--emerald-soft)', color: 'var(--emerald)' }}>
              {q.status}
            </span>
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 4 }}>
            {q.type} • {q.date}
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-primary)', marginTop: 8, lineHeight: 1.45 }}>{q.subject}</p>
          <div
            style={{
              marginTop: 10,
              padding: 10,
              borderRadius: 10,
              background: 'var(--surface-elevated)',
              fontSize: 12,
              color: 'var(--text-secondary)',
            }}
          >
            <strong>Reply:</strong> {q.reply}
          </div>
        </div>
      ))}
    </div>
  );
}

export function EventsScreen() {
  return (
    <div style={{ padding: '4px 18px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="card" style={{ padding: 36, textAlign: 'center' }}>
        <Calendar size={32} color="var(--text-muted)" style={{ margin: '0 auto 10px' }} />
        <div className="font-display" style={{ fontSize: 16, fontWeight: 700 }}>No Upcoming Events</div>
        <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 4 }}>
          Campus fests, workshops, and club events will appear here once announced.
        </p>
      </div>
    </div>
  );
}

export function VirtualIDScreen() {
  return (
    <div style={{ padding: '4px 18px 16px' }}>
      <div
        style={{
          background: 'var(--hero-bg)',
          borderRadius: 24,
          padding: 22,
          color: '#fff',
          textAlign: 'center',
          boxShadow: '0 20px 40px rgba(0,0,0,0.25)',
        }}
      >
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: '#fca5a5' }}>
          CHANDIGARH UNIVERSITY
        </div>
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 22,
            background: 'linear-gradient(135deg, #d9232e, #7c3aed)',
            margin: '16px auto 12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 26,
            fontWeight: 800,
            border: '3px solid rgba(255,255,255,0.25)',
          }}
        >
          AK
        </div>
        <div className="font-display" style={{ fontSize: 20, fontWeight: 700 }}>{STUDENT.fullName}</div>
        <div className="tabular" style={{ fontSize: 13.5, color: 'var(--hero-muted)', marginTop: 2 }}>
          UID: {STUDENT.uid}
        </div>
        <div style={{ fontSize: 12, color: 'var(--hero-muted)', marginTop: 6 }}>{STUDENT.program}</div>

        <div
          style={{
            margin: '20px auto 8px',
            width: 140,
            height: 140,
            borderRadius: 18,
            background: '#fff',
            color: '#0f172a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <QrCode size={104} strokeWidth={1.6} />
        </div>
        <div style={{ fontSize: 11, color: 'var(--hero-muted)' }}>Valid for Campus Gate & Library Access</div>
      </div>
    </div>
  );
}

export function SettingsScreen({ theme, onToggleTheme }) {
  return (
    <div style={{ padding: '4px 18px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="card" style={{ overflow: 'hidden' }}>
        <div
          style={{
            padding: '14px 16px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Moon size={18} color="var(--indigo)" />
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Dark Mode</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>Easier on the eyes at night</div>
            </div>
          </div>
          <button
            onClick={onToggleTheme}
            style={{
              width: 46,
              height: 26,
              borderRadius: 999,
              border: 'none',
              background: theme === 'dark' ? 'var(--brand)' : 'var(--border)',
              position: 'relative',
              cursor: 'pointer',
              transition: 'background 0.2s ease',
            }}
          >
            <span
              style={{
                position: 'absolute',
                top: 3,
                left: theme === 'dark' ? 23 : 3,
                width: 20,
                height: 20,
                borderRadius: '50%',
                background: '#fff',
                transition: 'left 0.2s ease',
              }}
            />
          </button>
        </div>

        <div
          style={{
            padding: '14px 16px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <Lock size={18} color="var(--sky)" />
          <div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Change Password</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>Update your CUIMS credentials</div>
          </div>
        </div>

        <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <Shield size={18} color="var(--emerald)" />
          <div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Privacy Policy</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>How your data is protected</div>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>
        CUIMS Redesign • Version 2.0 (Build 36)
      </div>
    </div>
  );
}
