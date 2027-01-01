import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Clock,
  MapPin,
  User,
  CalendarCheck,
  BriefcaseMedical,
  Search,
  Copy,
  Check,
  Building2,
  Calendar,
  Star,
  Lock,
  Shield,
  QrCode,
  Send,
  Plus,
} from 'lucide-react';
import {
  STUDENT,
  TODAY_CLASSES,
  SUBJECTS_ATTENDANCE,
  ANNOUNCEMENTS,
  MESSAGES,
  QUERIES,
} from '../data/mockData';
import { useStudentData } from '../context/StudentDataContext';

function BackBtn() {
  return null;
}

/* 1. ATTENDANCE */
export function AttendanceScreen({ onBack, onRegisterSubBack, onRegisterAttendanceMeta }) {
  const { attendance: SUBJECTS_ATTENDANCE, student: STUDENT } = useStudentData();
  const [session, setSession] = useState('CurrentSession (26272)');
  const [filter, setFilter] = useState('All');
  const [expanded, setExpanded] = useState('25CSH-276');
  const [detailSub, setDetailSub] = useState(null);

  const totalAttended = SUBJECTS_ATTENDANCE.reduce((a, b) => a + b.attended, 0);
  const totalDelivered = SUBJECTS_ATTENDANCE.reduce((a, b) => a + b.total, 0);
  const overallPct = totalDelivered > 0 ? Math.round((totalAttended / totalDelivered) * 100) : 0;

  React.useEffect(() => {
    if (!onRegisterSubBack) return;
    if (detailSub) {
      onRegisterSubBack(() => () => setDetailSub(null));
    } else {
      onRegisterSubBack(null);
    }
    return () => onRegisterSubBack(null);
  }, [detailSub, onRegisterSubBack]);

  React.useEffect(() => {
    if (!onRegisterAttendanceMeta) return;
    const activePct = detailSub
      ? detailSub.total > 0
        ? Math.round((detailSub.attended / detailSub.total) * 100)
        : null
      : overallPct;
    onRegisterAttendanceMeta(activePct !== null ? { pct: activePct } : null);
    return () => onRegisterAttendanceMeta(null);
  }, [detailSub, overallPct, onRegisterAttendanceMeta]);

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const el = document.querySelector('.app-scroll');
    if (el) el.scrollTo({ top: 0, behavior: 'auto' });
  }, [detailSub]);

  if (detailSub) {
    const pct = detailSub.total > 0 ? Math.round((detailSub.attended / detailSub.total) * 100) : null;
    const ringPct = pct ?? 0;
    const radius = 84;
    const arcLen = Math.PI * radius;
    const dashOffset = arcLen * (1 - Math.min(100, Math.max(0, ringPct)) / 100);
    const ringColor = pct === null ? '#94a3b8' : pct >= 76 ? '#16a34a' : pct >= 75 ? '#d97706' : 'var(--accent-text)';
    const logs = [
      { date: '30 Dec 2026', time: '10:20 AM', type: 'Lecture', status: 'Present' },
      { date: '29 Dec 2026', time: '10:20 AM', type: 'Lecture', status: 'Present' },
      { date: '27 Dec 2026', time: '11:20 AM', type: 'Lecture', status: 'Absent' },
      { date: '26 Dec 2026', time: '10:20 AM', type: 'Lecture', status: 'Present' },
      { date: '24 Dec 2026', time: '01:55 PM', type: 'Practical / Lab', status: 'Present' },
      { date: '23 Dec 2026', time: '09:30 AM', type: 'Lecture', status: 'Present' },
      { date: '22 Dec 2026', time: '12:10 PM', type: 'Tutorial', status: 'Present' },
      { date: '20 Dec 2026', time: '10:20 AM', type: 'Lecture', status: 'Absent' },
      { date: '19 Dec 2026', time: '02:45 PM', type: 'Practical / Lab', status: 'Present' },
      { date: '18 Dec 2026', time: '09:30 AM', type: 'Lecture', status: 'Present' },
      { date: '17 Dec 2026', time: '11:20 AM', type: 'Lecture', status: 'Present' },
      { date: '16 Dec 2026', time: '10:20 AM', type: 'Lecture', status: 'Present' },
      { date: '14 Dec 2026', time: '01:55 PM', type: 'Practical / Lab', status: 'Present' },
      { date: '13 Dec 2026', time: '09:30 AM', type: 'Lecture', status: 'Absent' },
      { date: '12 Dec 2026', time: '12:10 PM', type: 'Tutorial', status: 'Present' },
      { date: '10 Dec 2026', time: '10:20 AM', type: 'Lecture', status: 'Present' },
      { date: '09 Dec 2026', time: '11:20 AM', type: 'Lecture', status: 'Present' },
      { date: '07 Dec 2026', time: '02:45 PM', type: 'Practical / Lab', status: 'Present' },
      { date: '06 Dec 2026', time: '09:30 AM', type: 'Lecture', status: 'Absent' },
      { date: '05 Dec 2026', time: '10:20 AM', type: 'Lecture', status: 'Present' },
      { date: '03 Dec 2026', time: '12:10 PM', type: 'Tutorial', status: 'Present' },
      { date: '02 Dec 2026', time: '09:30 AM', type: 'Lecture', status: 'Present' },
    ];

    return (
      <div className="anim-push" style={{ padding: '6px 18px 28px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <BackBtn onBack={() => setDetailSub(null)} label="Attendance" />

        {/* Subject Header Card */}
        <div
          style={{
            background: 'var(--hero-bg)',
            borderRadius: 24,
            padding: '18px 20px',
            color: '#ffffff',
            boxShadow: 'var(--hero-shadow)',
          }}
        >
          <div className="tabular" style={{ fontSize: 11, fontWeight: 700, opacity: 0.85 }}>
            {detailSub.code} • {session}
          </div>
          <h3 className="font-display" style={{ fontSize: 20, fontWeight: 800, marginTop: 3, lineHeight: 1.2 }}>
            {detailSub.name}
          </h3>
          <div className="tabular" style={{ fontSize: 12.5, opacity: 0.9, marginTop: 4 }}>
            {detailSub.attended} / {detailSub.total} classes attended
          </div>
        </div>

        {/* Dedicated Semi-Circular Attendance Ring Card */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 24,
            padding: '16px 18px 18px',
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 6px 18px rgba(15, 23, 42, 0.04)',
          }}
        >
          <div style={{ marginBottom: 4 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#64748b', letterSpacing: '0.06em' }}>
              ATTENDANCE OVERVIEW
            </span>
          </div>

          <div style={{ position: 'relative', width: 220, height: 124, margin: '4px auto 0' }}>
            <svg width="220" height="124" viewBox="0 0 220 124" style={{ display: 'block' }}>
              {/* Background Semi-Circle Track */}
              <path
                d={`M ${110 - radius} 108 A ${radius} ${radius} 0 0 1 ${110 + radius} 108`}
                fill="none"
                stroke="#f1f5f9"
                strokeWidth="15"
                strokeLinecap="round"
              />
              {/* Active Semi-Circle Progress Ring */}
              <path
                d={`M ${110 - radius} 108 A ${radius} ${radius} 0 0 1 ${110 + radius} 108`}
                fill="none"
                stroke={ringColor}
                strokeWidth="15"
                strokeLinecap="round"
                strokeDasharray={arcLen}
                strokeDashoffset={dashOffset}
                style={{ transition: 'stroke-dashoffset 0.6s cubic-bezier(0.22, 1, 0.36, 1)' }}
              />
            </svg>

            {/* Centered Percentage Readout */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 10,
                textAlign: 'center',
              }}
            >
              <div className="tabular font-display" style={{ fontSize: 34, fontWeight: 800, color: '#0f172a', lineHeight: 1 }}>
                {pct !== null ? `${pct}%` : '—'}
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#64748b', marginTop: 4 }}>
                {detailSub.attended} of {detailSub.total} lectures
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 12 }}>
            {[
              { label: 'Attended', val: detailSub.attended },
              { label: 'Delivered', val: detailSub.total },
              { label: 'Min Req', val: '75%' },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  background: '#f8fafc',
                  borderRadius: 14,
                  padding: '8px 10px',
                  textAlign: 'center',
                  border: '1px solid #f1f5f9',
                }}
              >
                <div style={{ fontSize: 10, fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>{stat.label}</div>
                <div className="tabular font-display" style={{ fontSize: 14.5, fontWeight: 800, color: '#0f172a', marginTop: 2 }}>
                  {stat.val}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Lecture Log Card */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 24,
            padding: 16,
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b', letterSpacing: '0.06em', marginBottom: 10 }}>
            RECENT LECTURE LOG
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {logs.map((log, i) => (
              <div
                key={i}
                style={{
                  padding: '11px 13px',
                  borderRadius: 16,
                  background: '#f8fafc',
                  border: '1px solid #f1f5f9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div className="tabular" style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>
                    {log.date} • {log.time}
                  </div>
                  <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 1 }}>{log.type}</div>
                </div>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    padding: '4px 11px',
                    borderRadius: 999,
                    background: log.status === 'Present' ? '#ecfdf5' : 'var(--accent-soft)',
                    color: log.status === 'Present' ? '#16a34a' : 'var(--accent-text)',
                  }}
                >
                  {log.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const filtered = SUBJECTS_ATTENDANCE.filter((s) => (filter === 'All' ? true : s.status === filter));

  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <BackBtn onBack={onBack} />

      <div style={{ background: '#ffffff', borderRadius: 16, padding: '10px 14px', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#64748b' }}>Academic Session</span>
        <select
          value={session}
          onChange={(e) => setSession(e.target.value)}
          style={{ border: 'none', background: 'var(--accent-soft)', color: 'var(--accent-dark)', fontWeight: 700, fontSize: 12, padding: '6px 10px', borderRadius: 999, outline: 'none' }}
        >
          <option value="CurrentSession (26272)">CurrentSession (26272)</option>
          <option value="PreviousSession (26271)">PreviousSession (26271)</option>
          <option value="WinterSession (26274)">WinterSession (26274)</option>
        </select>
      </div>

      <div
        style={{
          background: 'var(--hero-bg)',
          borderRadius: 26,
          padding: '24px 20px',
          color: '#fff',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: 'var(--hero-shadow)',
        }}
      >
        {/* Layered Blue Ambient Shades */}
        <div
          style={{
            position: 'absolute',
            right: -36,
            top: -36,
            width: 170,
            height: 170,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(252, 165, 165, 0.28) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: -40,
            bottom: -40,
            width: 150,
            height: 150,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(30, 58, 138, 0.45) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            position: 'relative',
            zIndex: 1,
          }}
        >
          {/* Left: Large Stacked Editorial Name */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              className="font-display"
              style={{
                fontSize: 32,
                fontWeight: 900,
                letterSpacing: '-0.02em',
                lineHeight: 0.95,
                color: '#ffffff',
                textTransform: 'uppercase',
              }}
            >
              ADMIN
            </div>
            <div
              className="font-display"
              style={{
                fontSize: 17,
                fontWeight: 800,
                letterSpacing: '0.08em',
                lineHeight: 1.15,
                color: 'rgba(255, 255, 255, 0.9)',
                textTransform: 'uppercase',
                marginTop: 2,
              }}
            >
              PORTAL
            </div>
            <div
              className="tabular"
              style={{
                display: 'inline-block',
                fontSize: 11,
                fontWeight: 600,
                color: 'rgba(255, 255, 255, 0.85)',
                background: 'rgba(255, 255, 255, 0.14)',
                padding: '3px 9px',
                borderRadius: 999,
                marginTop: 10,
              }}
            >
              {STUDENT.uid} • {STUDENT.semester}
            </div>
          </div>

          {/* Right: Upgraded SVG Circular Gauge with Rounded Caps & Tick Ring */}
          <div style={{ position: 'relative', width: 104, height: 104, flexShrink: 0 }}>
            <svg width="104" height="104" viewBox="0 0 104 104" style={{ transform: 'rotate(-90deg)' }}>
              <defs>
                <linearGradient id="attRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor="#fca5a5" />
                </linearGradient>
              </defs>
              {/* Subtle dashed outer tick ring */}
              <circle
                cx="52"
                cy="52"
                r="48"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.5"
                strokeDasharray="2 5"
              />
              {/* Track */}
              <circle
                cx="52"
                cy="52"
                r="39"
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="9"
              />
              {/* Progress Arc with Round Caps */}
              <circle
                cx="52"
                cy="52"
                r="39"
                fill="none"
                stroke="url(#attRingGrad)"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 39}
                strokeDashoffset={2 * Math.PI * 39 * (1 - overallPct / 100)}
                style={{ filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.45))' }}
              />
            </svg>

            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div className="tabular font-display" style={{ display: 'flex', alignItems: 'baseline', lineHeight: 1 }}>
                <span style={{ fontSize: 24, fontWeight: 900 }}>{overallPct}</span>
                <span style={{ fontSize: 12, fontWeight: 700, marginLeft: 1, opacity: 0.9 }}>%</span>
              </div>
              <span style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: '0.08em', opacity: 0.8, marginTop: 3 }}>
                OVERALL
              </span>
            </div>
          </div>
        </div>

        {/* 3 Shaded Glass Stat Tiles */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 10,
            marginTop: 18,
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div
            style={{
              padding: '10px 10px',
              borderRadius: 14,
              background: 'rgba(255, 255, 255, 0.14)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
            }}
          >
            <div className="tabular font-display" style={{ fontSize: 16, fontWeight: 800 }}>
              {totalAttended}/{totalDelivered}
            </div>
            <div style={{ opacity: 0.85, fontSize: 10.5, marginTop: 2 }}>Attended</div>
          </div>

          <div
            style={{
              padding: '10px 10px',
              borderRadius: 14,
              background: 'rgba(255, 255, 255, 0.14)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
            }}
          >
            <div className="tabular font-display" style={{ fontSize: 16, fontWeight: 800 }}>
              3
            </div>
            <div style={{ opacity: 0.85, fontSize: 10.5, marginTop: 2 }}>On track</div>
          </div>

          <div
            style={{
              padding: '10px 10px',
              borderRadius: 14,
              background: 'rgba(255, 255, 255, 0.14)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
            }}
          >
            <div className="tabular font-display" style={{ fontSize: 16, fontWeight: 800, color: '#fde047' }}>
              1
            </div>
            <div style={{ opacity: 0.85, fontSize: 10.5, marginTop: 2 }}>Below 75%</div>
          </div>
        </div>
      </div>

      <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
        {['All', 'Short', 'Borderline', 'On track'].map((chip) => {
          const active = filter === chip;
          return (
            <button
              key={chip}
              onClick={() => setFilter(chip)}
              style={{
                padding: '7px 14px',
                borderRadius: 999,
                border: active ? '1px solid var(--accent-text)' : '1px solid var(--border-subtle)',
                background: active ? 'var(--accent-text)' : '#ffffff',
                color: active ? '#ffffff' : '#475569',
                fontSize: 12,
                fontWeight: 600,
                whiteSpace: 'nowrap',
                cursor: 'pointer',
              }}
            >
              {chip}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map((sub) => {
          const pct = sub.total > 0 ? Math.round((sub.attended / sub.total) * 100) : null;
          const isOpen = expanded === sub.code;
          const color =
            pct === null ? '#94a3b8' : pct > 75 ? '#16a34a' : pct === 75 ? '#ca8a04' : 'var(--accent-text)';

          return (
            <div
              key={sub.code}
              style={{
                background: '#ffffff',
                borderRadius: 26,
                padding: '24px 20px',
                border: '1px solid var(--border-subtle)',
                boxShadow: '0 6px 20px rgba(15, 23, 42, 0.05)',
              }}
            >
              {/* Normal Collapsed Header: Subject Name on top, Code + Classes Attended below, Arrow on right */}
              <div
                onClick={() => setExpanded(isOpen ? null : sub.code)}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, cursor: 'pointer' }}
              >
                <div style={{ minWidth: 0 }}>
                  <div className="font-display" style={{ fontSize: 17, fontWeight: 800, color: '#0f172a', lineHeight: 1.25 }}>
                    {sub.name}
                  </div>
                  <div className="tabular" style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 7, fontSize: 13 }}>
                    <span style={{ fontWeight: 700, color: 'var(--accent-text)' }}>{sub.code}</span>
                    <span style={{ color: '#cbd5e1' }}>•</span>
                    <span style={{ fontWeight: 500, color: '#64748b' }}>
                      {sub.total > 0 ? `${sub.attended}/${sub.total} attended` : '0/0 attended'}
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: isOpen ? 'var(--accent-text)' : 'var(--accent-soft)',
                    color: isOpen ? '#ffffff' : 'var(--accent-text)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    transition: 'all 0.2s ease',
                  }}
                >
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </div>

              {/* Expanded Dropdown: Detailed Breakdown + Predictor + VIEW ATTENDANCE */}
              {isOpen && (
                <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid #f5e6e9' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {[
                      { label: 'Total Delv.', val: sub.total },
                      { label: 'Total Attd.', val: sub.attended },
                      { label: 'Duty Leave N P', val: 0 },
                      { label: 'Duty Leave Others', val: 0 },
                      { label: 'Medical Leave', val: 0 },
                      { label: 'Eligible Delivered', val: sub.total },
                      { label: 'Eligible Attended', val: sub.attended },
                      {
                        label: 'Eligible Percentage',
                        val: pct !== null ? `${pct}%` : '—',
                        highlight: color,
                      },
                    ].map((row) => (
                      <div
                        key={row.label}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: 13,
                        }}
                      >
                        <span style={{ fontWeight: 600, color: '#334155' }}>{row.label}</span>
                        <span
                          className="tabular"
                          style={{
                            fontWeight: 800,
                            color: row.highlight || '#0f172a',
                          }}
                        >
                          {row.val}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setDetailSub(sub)}
                    style={{
                      marginTop: 14,
                      width: '100%',
                      height: 46,
                      borderRadius: 999,
                      border: 'none',
                      background: 'var(--hero-bg)',
                      color: '#ffffff',
                      fontSize: 13,
                      fontWeight: 800,
                      letterSpacing: '0.04em',
                      cursor: 'pointer',
                      boxShadow: '0 8px 20px rgba(217, 35, 46, 0.25)',
                    }}
                  >
                    VIEW ATTENDANCE
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* 2. TIME TABLE */
const DAYS = [
  { day: 'MON', date: '28' },
  { day: 'TUE', date: '29' },
  { day: 'WED', date: '30' },
  { day: 'THU', date: '31' },
  { day: 'FRI', date: '1' },
  { day: 'SAT', date: '2' },
  { day: 'SUN', date: '3' },
];

const TIMETABLE_SLOTS = [
  { id: 1, subject: 'Operating System', type: 'Lecture', start: 620, end: 670, room: 'D3, 507', faculty: 'Mandeep Singh' },
  { id: 2, subject: 'Computer Networks', type: 'Lecture', start: 680, end: 730, room: 'D3, 405', faculty: 'Dr. R. Sharma' },
  { id: 3, subject: 'Fundamental of Cybersecurity', type: 'Lecture', start: 730, end: 780, room: 'D3, 401', faculty: 'Shweta' },
  { id: 4, subject: 'Soft Skills – II', type: 'Practical', start: 835, end: 885, room: 'D2, 317', faculty: 'Jaspreet Kaur' },
  { id: 5, subject: 'Soft Skills – II', type: 'Practical', start: 885, end: 935, room: 'D2, 317', faculty: 'Jaspreet Kaur' },
  { id: 6, subject: 'Advanced Data Structures Lab', type: 'Practical', start: 945, end: 985, room: 'D2, 204', faculty: 'Mandeep Singh' },
];

const START_MIN = 540; // 9:00 AM
const END_MIN = 985; // 4:25 PM
const PX_PER_MIN = 1.75;
const TIMELINE_MARKS = [
  { min: 540, label: '9' },
  { min: 600, label: '10' },
  { min: 660, label: '11' },
  { min: 720, label: '12' },
  { min: 780, label: '1' },
  { min: 840, label: '2' },
  { min: 900, label: '3' },
  { min: 960, label: '4' },
];

export function TimetableScreen({ onBack }) {
  const { timetable: liveTimetable, isLive } = useStudentData();

  const buildWeekDays = () => {
    const now = new Date();
    const jsDay = now.getDay();
    const mondayOffset = jsDay === 0 ? -6 : 1 - jsDay;
    const monday = new Date(now);
    monday.setDate(now.getDate() + mondayOffset);
    const shortNames = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
    const keyNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const fullNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    return shortNames.map((short, idx) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + idx);
      return {
        short,
        key: keyNames[idx],
        full: fullNames[idx],
        date: String(d.getDate()),
      };
    });
  };

  const weekDays = buildWeekDays();
  const todayKey = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date().getDay()];
  const [selectedDayKey, setSelectedDayKey] = useState(todayKey);
  const [nowMin, setNowMin] = useState(() => {
    const n = new Date();
    return n.getHours() * 60 + n.getMinutes();
  });

  React.useEffect(() => {
    const id = setInterval(() => {
      const n = new Date();
      setNowMin(n.getHours() * 60 + n.getMinutes());
    }, 30000);
    return () => clearInterval(id);
  }, []);

  const selectedDayObj = weekDays.find((d) => d.key === selectedDayKey) || weekDays[0];
  const isTodaySelected = selectedDayKey === todayKey;

  const activeSlots = isLive
    ? liveTimetable
        .filter((c) => c.day === selectedDayKey)
        .map((c, idx) => ({
          id: (c.code || 'CLS') + '-' + (c.startMin || 0) + '-' + idx,
          subject: c.name || c.code,
          type: c.type || 'Lecture',
          start: c.startMin || 570,
          end: c.endMin || 620,
          room: c.room || 'Campus',
          faculty: c.faculty || 'CU Faculty',
        }))
    : selectedDayKey === 'Sat' || selectedDayKey === 'Sun'
      ? []
      : TIMETABLE_SLOTS;

  const totalHeight = (END_MIN - START_MIN) * PX_PER_MIN;
  const nowTop = Math.max(0, Math.min(totalHeight, (nowMin - START_MIN) * PX_PER_MIN));
  const showNowLine = isTodaySelected && nowMin >= START_MIN && nowMin <= END_MIN;

  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <BackBtn onBack={onBack} />

      <div
        style={{
          background: 'var(--hero-bg)',
          borderRadius: 24,
          padding: 18,
          color: '#fff',
          boxShadow: 'var(--hero-shadow)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.8 }}>9:30 AM – 4:25 PM</div>
            <div className="font-display" style={{ fontSize: 20, fontWeight: 800 }}>{selectedDayObj.full}</div>
          </div>
          <span
            className="tabular"
            style={{
              padding: '5px 12px',
              borderRadius: 999,
              background: 'rgba(255, 255, 255, 0.18)',
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {activeSlots.length} {activeSlots.length === 1 ? 'Class' : 'Classes'}
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
          {weekDays.map((d) => {
            const active = selectedDayKey === d.key;
            return (
              <button
                key={d.key}
                onClick={() => setSelectedDayKey(d.key)}
                style={{
                  padding: '8px 0',
                  borderRadius: 14,
                  border: 'none',
                  background: active ? '#fff' : 'transparent',
                  color: active ? 'var(--accent-text)' : 'rgba(255,255,255,0.85)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 3,
                }}
              >
                <span style={{ fontSize: 10, fontWeight: 600 }}>{d.short}</span>
                <span className="tabular font-display" style={{ fontSize: 14, fontWeight: 800 }}>{d.date}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeSlots.length === 0 ? (
        <div style={{ background: '#fff', borderRadius: 22, padding: 32, textAlign: 'center', border: '1px solid var(--border-subtle)' }}>
          <div className="font-display" style={{ fontSize: 15, fontWeight: 700, color: '#0f172a' }}>No Classes Scheduled</div>
          <p style={{ fontSize: 12.5, color: '#64748b', marginTop: 4 }}>
            {isLive ? 'No lectures scheduled for ' + selectedDayObj.full + '.' : 'Weekend break.'}
          </p>
        </div>
      ) : (
        <>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              marginTop: 4,
            }}
          >
            <div style={{ flex: 1, height: 1, background: '#e2e8f0' }} />
            <span
              className="font-display"
              style={{
                fontSize: 11.5,
                fontWeight: 800,
                letterSpacing: '0.14em',
                color: '#64748b',
              }}
            >
              TIMELINE
            </span>
            <div style={{ flex: 1, height: 1, background: '#e2e8f0' }} />
          </div>

          <div style={{ position: 'relative', height: totalHeight + 16, marginTop: 4 }}>
            <div
              style={{
                position: 'absolute',
                left: 46,
                top: 0,
                bottom: 16,
                width: 2,
                background: 'var(--accent-track)',
                borderRadius: 999,
              }}
            />

            {TIMELINE_MARKS.map((h) => {
              const top = (h.min - START_MIN) * PX_PER_MIN;
              return (
                <div
                  key={h.label}
                  style={{
                    position: 'absolute',
                    top,
                    left: 0,
                    right: 0,
                    transform: 'translateY(-50%)',
                    display: 'flex',
                    alignItems: 'center',
                    pointerEvents: 'none',
                  }}
                >
                  <span
                    className="tabular"
                    style={{
                      width: 38,
                      textAlign: 'right',
                      fontSize: 10.5,
                      fontWeight: 700,
                      color: '#64748b',
                    }}
                  >
                    {h.label}
                  </span>
                  <div
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: '50%',
                      background: 'var(--accent-border)',
                      marginLeft: 5.5,
                    }}
                  />
                  <div
                    style={{
                      flex: 1,
                      height: 1,
                      borderTop: '1px dashed #e2e8f0',
                      marginLeft: 6,
                    }}
                  />
                </div>
              );
            })}

            {activeSlots.map((cls) => {
              const top = (cls.start - START_MIN) * PX_PER_MIN;
              const height = Math.max(64, (cls.end - cls.start) * PX_PER_MIN - 10);
              const isLiveClass = isTodaySelected && nowMin >= cls.start && nowMin < cls.end;
              const isDone = isTodaySelected && nowMin >= cls.end;
              const minsLeft = isLiveClass ? cls.end - nowMin : cls.end - cls.start;
              const isWarm = cls.type === 'Practical';

              return (
                <div
                  key={cls.id}
                  style={{
                    position: 'absolute',
                    top,
                    left: 60,
                    right: 0,
                    height,
                    background: isWarm
                      ? 'linear-gradient(135deg, #fffbeb 0%, #ffedd5 100%)'
                      : 'linear-gradient(135deg, #f8fafc 0%, var(--accent-soft) 100%)',
                    borderRadius: 18,
                    padding: '10px 13px',
                    border: isLiveClass
                      ? '1.5px solid var(--accent-text)'
                      : isWarm
                      ? '1px solid #fed7aa'
                      : '1px solid #cbd5e1',
                    boxShadow: isLiveClass
                      ? 'var(--hero-shadow)'
                      : '0 3px 10px rgba(15, 23, 42, 0.04)',
                    opacity: isDone ? 0.58 : 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    zIndex: 2,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                    <div
                      className="font-display"
                      style={{
                        fontSize: 13.5,
                        fontWeight: 800,
                        color: '#0f172a',
                        lineHeight: 1.2,
                      }}
                    >
                      {cls.subject}
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0, lineHeight: 1 }}>
                      <div
                        className="tabular font-display"
                        style={{
                          fontSize: 14,
                          fontWeight: 800,
                          color: isLiveClass ? 'var(--accent-text)' : isWarm ? '#c2410c' : '#0f172a',
                        }}
                      >
                        {minsLeft}m
                      </div>
                      <div style={{ fontSize: 8.5, fontWeight: 700, color: '#64748b', marginTop: 2 }}>
                        {isLiveClass ? 'REMAINING' : 'DURATION'}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 3,
                        fontSize: 10.5,
                        fontWeight: 700,
                        color: isLiveClass ? 'var(--accent-text)' : isWarm ? '#c2410c' : '#475569',
                      }}
                    >
                      <MapPin size={10.5} /> {cls.room}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 10.5, color: '#64748b' }}>
                      <User size={10.5} /> {cls.faculty}
                    </span>
                  </div>
                </div>
              );
            })}

            {showNowLine && (
              <div
                style={{
                  position: 'absolute',
                  top: nowTop,
                  left: 41,
                  right: 0,
                  transform: 'translateY(-50%)',
                  display: 'flex',
                  alignItems: 'center',
                  zIndex: 5,
                  pointerEvents: 'none',
                }}
              >
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    background: 'var(--accent-text)',
                    border: '2.5px solid #ffffff',
                    boxShadow: '0 0 0 3px rgba(37, 99, 235, 0.22)',
                    flexShrink: 0,
                  }}
                />
                <div
                  style={{
                    flex: 1,
                    height: 2,
                    background: 'var(--accent-text)',
                    opacity: 0.55,
                  }}
                />
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

/* 3. LEAVE */
export function LeaveScreen({ onBack, onRegisterSubBack }) {
  const [selected, setSelected] = useState(null); // 'Duty Leave' | 'Medical Leave'
  const [showForm, setShowForm] = useState(false);

  React.useEffect(() => {
    if (!onRegisterSubBack) return;
    if (selected && showForm) {
      onRegisterSubBack(() => () => setShowForm(false));
    } else if (selected) {
      onRegisterSubBack(() => () => setSelected(null));
    } else {
      onRegisterSubBack(null);
    }
    return () => onRegisterSubBack(null);
  }, [selected, showForm, onRegisterSubBack]);
  const [leaveType, setLeaveType] = useState('day'); // 'day' | 'lecture'
  const [dutyScope, setDutyScope] = useState('Internal'); // 'Internal' | 'External'
  const [activityFilter, setActivityFilter] = useState('All Events');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [purpose, setPurpose] = useState('');
  const [declared, setDeclared] = useState(false);
  const [appliedLeaves, setAppliedLeaves] = useState([
    {
      id: 1,
      kind: 'Duty Leave',
      title: 'Smart India Hackathon — Internal Round',
      date: '14 Nov 2026',
      mode: 'Day Bases',
      status: 'Approved',
    },
  ]);

  const items = [
    { id: 'duty', title: 'Duty Leave', desc: 'Official work assignments & events', icon: CalendarCheck, color: 'var(--accent-text)', bg: 'var(--accent-soft)', ok: true },
    { id: 'medical', title: 'Medical Leave', desc: 'Health & wellness leave', icon: BriefcaseMedical, color: '#16a34a', bg: '#ecfdf5', ok: true },
    { id: 'general', title: 'General Leave', desc: 'Personal time off — Coming soon', icon: Clock, color: '#94a3b8', bg: '#f1f5f9', ok: false },
  ];

  // Form Screen (after tapping +)
  if (selected && showForm) {
    return (
      <div style={{ padding: '6px 18px 28px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <BackBtn onBack={() => setShowForm(false)} label={selected} />

        {/* Real CUIMS Duty Leave: Internal / External + Explore Activities */}
        {selected === 'Duty Leave' && (
          <div style={{ background: '#fff', borderRadius: 22, padding: 14, border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {['Internal', 'External'].map((scope) => (
                <button
                  key={scope}
                  type="button"
                  onClick={() => setDutyScope(scope)}
                  style={{
                    padding: '9px 10px',
                    borderRadius: 12,
                    border: dutyScope === scope ? '1.5px solid var(--accent-text)' : '1px solid #e2e8f0',
                    background: dutyScope === scope ? 'var(--accent-soft)' : '#f8fafc',
                    color: dutyScope === scope ? 'var(--accent-dark)' : '#475569',
                    fontSize: 12.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {scope}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: '#64748b' }}>Explore Activities</span>
              <select
                value={activityFilter}
                onChange={(e) => setActivityFilter(e.target.value)}
                style={{ border: 'none', background: 'var(--accent-soft)', color: 'var(--accent-dark)', fontWeight: 700, fontSize: 11.5, padding: '5px 10px', borderRadius: 999, outline: 'none' }}
              >
                <option value="All Events">All Events</option>
                <option value="Hackathons">Hackathons</option>
                <option value="Cultural / Sports">Cultural / Sports</option>
              </select>
            </div>
          </div>
        )}

        {/* Type * */}
        <div style={{ background: '#fff', borderRadius: 22, padding: 14, border: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>
            Type <span style={{ color: 'var(--accent-text)' }}>*</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {[
              { id: 'day', title: 'Day Bases', sub: 'All lectures of the day' },
              { id: 'lecture', title: 'Lecture Bases', sub: 'Only the lectures you pick' },
            ].map((t) => {
              const active = leaveType === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setLeaveType(t.id)}
                  style={{
                    padding: '10px 10px',
                    borderRadius: 16,
                    border: active ? '1.5px solid var(--accent-text)' : '1px solid #cbd5e1',
                    background: active ? 'var(--accent-soft)' : '#ffffff',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  <div className="font-display" style={{ fontSize: 13, fontWeight: 700, color: active ? 'var(--accent-text)' : '#0f172a' }}>
                    {t.title}
                  </div>
                  <div style={{ fontSize: 10.5, color: '#64748b', marginTop: 2 }}>{t.sub}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category * */}
        <div style={{ background: '#fff', borderRadius: 22, padding: 14, border: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>
            Category <span style={{ color: 'var(--accent-text)' }}>*</span>
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{
              width: '100%',
              height: 44,
              padding: '0 12px',
              borderRadius: 14,
              border: '1px solid #cbd5e1',
              background: '#f8fafc',
              fontSize: 13,
              color: category ? '#0f172a' : '#64748b',
              outline: 'none',
            }}
          >
            <option value="">Select category</option>
            <option value="Technical / Hackathon">Technical / Hackathon</option>
            <option value="Sports / Cultural">Sports / Cultural</option>
            <option value="NCC / NSS">NCC / NSS</option>
          </select>
        </div>

        {/* Select Date * */}
        <div style={{ background: '#fff', borderRadius: 22, padding: 14, border: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>
            Select Date <span style={{ color: 'var(--accent-text)' }}>*</span>
          </div>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{
              width: '100%',
              height: 44,
              padding: '0 12px',
              borderRadius: 14,
              border: '1px solid #cbd5e1',
              background: '#f8fafc',
              fontSize: 13,
              color: '#0f172a',
            }}
          />
          <div style={{ fontSize: 11, color: '#64748b', marginTop: 7, lineHeight: 1.4 }}>
            A leave can be applied up to 48 hours ahead, or for a past date. Not for today.
          </div>
        </div>

        {/* Purpose * */}
        <div style={{ background: '#fff', borderRadius: 22, padding: 14, border: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>
            Purpose of {selected} <span style={{ color: 'var(--accent-text)' }}>*</span>
          </div>
          <textarea
            rows={3}
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            placeholder={`Write the reason for this ${selected.toLowerCase()}`}
            style={{
              width: '100%',
              padding: 12,
              borderRadius: 14,
              border: '1px solid #cbd5e1',
              background: '#f8fafc',
              fontSize: 13,
              outline: 'none',
            }}
          />
        </div>

        {/* Supporting document */}
        <div style={{ background: '#fff', borderRadius: 22, padding: 14, border: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>
            Supporting document
          </div>
          <div
            style={{
              padding: '12px 14px',
              borderRadius: 14,
              border: '1px dashed #fca5a5',
              background: '#fff1f2',
              textAlign: 'center',
              fontSize: 12.5,
              fontWeight: 600,
              color: 'var(--accent-text)',
              cursor: 'pointer',
            }}
          >
            Choose File (jpeg / pdf, max 1MB)
          </div>
        </div>

        {/* Declaration */}
        <label
          style={{
            background: '#fff',
            borderRadius: 18,
            padding: '12px 14px',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            cursor: 'pointer',
            fontSize: 12,
            color: '#0f172a',
          }}
        >
          <input
            type="checkbox"
            checked={declared}
            onChange={(e) => setDeclared(e.target.checked)}
            style={{ width: 17, height: 17, accentColor: 'var(--accent-text)' }}
          />
          <span>
            <strong>Declaration:</strong> I have gone through all the Policies related to this Leave.
          </span>
        </label>

        {/* Note */}
        <div
          style={{
            background: 'var(--accent-soft)',
            borderRadius: 18,
            padding: '12px 14px',
            border: '1px solid var(--accent-border)',
            fontSize: 11.5,
            color: 'var(--accent-dark)',
            lineHeight: 1.45,
          }}
        >
          <strong>Note:</strong>
          <div>1. You can Apply Duty Leave for 10 Working Lectures per semester.</div>
          <div>2. In case of lecture base if timings are not shown, contact your HOD.</div>
        </div>

        {/* CLEAR + APPLY */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 10, marginTop: 4 }}>
          <button
            type="button"
            onClick={() => {
              setCategory('');
              setDate('');
              setPurpose('');
              setDeclared(false);
            }}
            style={{
              height: 48,
              borderRadius: 999,
              border: '1px solid #cbd5e1',
              background: '#ffffff',
              color: '#475569',
              fontSize: 13.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            CLEAR
          </button>

          <button
            type="button"
            onClick={() => {
              setAppliedLeaves((prev) => [
                {
                  id: Date.now(),
                  kind: selected,
                  title: purpose.trim() || category || `${selected} Application`,
                  date: date || '31 Dec 2026',
                  mode: leaveType === 'day' ? 'Day Bases' : 'Lecture Bases',
                  status: 'Pending',
                },
                ...prev,
              ]);
              setPurpose('');
              setDate('');
              setCategory('');
              setDeclared(false);
              setShowForm(false);
            }}
            style={{
              height: 48,
              borderRadius: 999,
              border: 'none',
              background: 'var(--accent-text)',
              color: '#ffffff',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(217, 35, 46, 0.28)',
            }}
          >
            APPLY
          </button>
        </div>
      </div>
    );
  }

  // Earlier Applied Leaves Screen + Floating (+) Button at bottom
  if (selected) {
    const filteredLeaves = appliedLeaves.filter((l) => l.kind === selected);
    return (
      <div style={{ padding: '6px 18px 80px', display: 'flex', flexDirection: 'column', gap: 14, minHeight: '100%', position: 'relative' }}>
        <BackBtn onBack={() => setSelected(null)} label="Leave Types" />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          <span
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: 999,
              background: 'var(--accent-soft)',
              color: 'var(--accent-text)',
            }}
          >
            {filteredLeaves.length} Applied
          </span>
        </div>

        {filteredLeaves.length === 0 ? (
          <div
            style={{
              background: '#ffffff',
              borderRadius: 26,
              padding: 32,
              textAlign: 'center',
              border: '1px solid var(--border-subtle)',
              boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
            }}
          >
            <CalendarCheck size={30} color="var(--accent-text)" style={{ margin: '0 auto 10px' }} />
            <div className="font-display" style={{ fontSize: 15.5, fontWeight: 700, color: '#0f172a' }}>
              No Earlier Leaves Applied
            </div>
            <p style={{ fontSize: 12.5, color: '#64748b', marginTop: 4 }}>
              Tap the <strong>+</strong> button below to submit a new {selected.toLowerCase()} request.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {filteredLeaves.map((lv) => (
              <div
                key={lv.id}
                style={{
                  background: '#ffffff',
                  borderRadius: 24,
                  padding: '15px 16px',
                  border: '1px solid var(--border-subtle)',
                  boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span className="tabular" style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--accent-text)' }}>
                    {lv.date} • {lv.mode}
                  </span>
                  <span
                    style={{
                      fontSize: 10.5,
                      fontWeight: 700,
                      padding: '3px 9px',
                      borderRadius: 999,
                      background: lv.status === 'Approved' ? '#ecfdf5' : '#fffbeb',
                      color: lv.status === 'Approved' ? '#16a34a' : '#d97706',
                    }}
                  >
                    {lv.status}
                  </span>
                </div>
                <div className="font-display" style={{ fontSize: 14.5, fontWeight: 700, color: '#0f172a', marginTop: 6 }}>
                  {lv.title}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Floating + Button at Bottom-Right */}
        <button
          type="button"
          onClick={() => setShowForm(true)}
          aria-label="Apply New Leave"
          style={{
            position: 'sticky',
            bottom: 16,
            alignSelf: 'flex-end',
            marginTop: 'auto',
            width: 54,
            height: 54,
            borderRadius: '50%',
            border: 'none',
            background: 'var(--accent-text)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 10px 26px rgba(217, 35, 46, 0.38)',
            zIndex: 25,
          }}
        >
          <Plus size={24} strokeWidth={2.5} />
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <BackBtn onBack={onBack} />
      {items.map((l) => {
        const Icon = l.icon;
        return (
          <button
            key={l.id}
            onClick={() => l.ok && setSelected(l.title)}
            style={{
              background: '#fff',
              borderRadius: 28,
              padding: '16px 18px',
              border: '1px solid var(--border-subtle)',
              boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
              display: 'flex',
              alignItems: 'center',
              gap: 13,
              textAlign: 'left',
              cursor: l.ok ? 'pointer' : 'not-allowed',
              opacity: l.ok ? 1 : 0.65,
            }}
          >
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: l.bg, color: l.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon size={20} />
            </div>
            <div style={{ flex: 1 }}>
              <div className="font-display" style={{ fontSize: 15, fontWeight: 700, color: '#0f172a' }}>{l.title}</div>
              <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{l.desc}</div>
            </div>
            {l.ok && <ChevronRight size={17} color="#94a3b8" />}
          </button>
        );
      })}
    </div>
  );
}

/* 4. MESSAGES & ANNOUNCEMENTS */
export function MessagesScreen({ initialTab = 'messages', onBack }) {
  const { announcements: liveAnnouncements, messages: liveMessages, isLive } = useStudentData();
  const [tab, setTab] = useState(initialTab);
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const [copied, setCopied] = useState(false);

  const notices = ANNOUNCEMENTS.filter(
    (a) => (cat === 'All' || a.category === cat) && a.title.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <BackBtn onBack={onBack} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', padding: 4, borderRadius: 14, background: '#fff', border: '1px solid var(--border-subtle)' }}>
        {[
          { id: 'messages', label: 'Messages (1)' },
          { id: 'announcements', label: 'Announcements (4)' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              height: 36,
              borderRadius: 10,
              border: 'none',
              background: tab === t.id ? 'var(--accent-text)' : 'transparent',
              color: tab === t.id ? '#fff' : '#64748b',
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, height: 42, padding: '0 12px', borderRadius: 12, background: '#fff', border: '1px solid var(--border-subtle)' }}>
        <Search size={15} color="#94a3b8" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search..."
          style={{ flex: 1, border: 'none', outline: 'none', fontSize: 13 }}
        />
      </div>

      {tab === 'messages' ? (
        MESSAGES.map((m) => (
          <div key={m.id} style={{ background: '#fff', borderRadius: 18, padding: 16, border: '1px solid var(--border-subtle)', borderLeft: '4px solid var(--accent-text)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-text)', background: 'var(--accent-soft)', padding: '3px 9px', borderRadius: 999 }}>{m.tag}</span>
              <span style={{ fontSize: 11, color: '#94a3b8' }}>{m.time}</span>
            </div>
            <div className="font-display" style={{ fontSize: 15, fontWeight: 700, color: '#0f172a' }}>{m.title}</div>
            <p style={{ fontSize: 12.5, color: '#475569', marginTop: 6, lineHeight: 1.5 }}>{m.body}</p>
            <button
              onClick={() => { navigator.clipboard?.writeText(m.body); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
              style={{ marginTop: 10, padding: '5px 10px', borderRadius: 999, border: '1px solid var(--border-subtle)', background: '#f8fafc', fontSize: 11.5, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}
            >
              {copied ? <Check size={12} color="#16a34a" /> : <Copy size={12} />} {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        ))
      ) : (
        <>
          <div className="no-scrollbar" style={{ display: 'flex', gap: 7, overflowX: 'auto' }}>
            {['All', 'Academics', 'Accounts', 'Events'].map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 999,
                  border: cat === c ? '1px solid var(--accent-text)' : '1px solid var(--border-subtle)',
                  background: cat === c ? 'var(--accent-text)' : '#fff',
                  color: cat === c ? '#fff' : '#475569',
                  fontSize: 11.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {c}
              </button>
            ))}
          </div>
          {notices.map((a) => (
            <div key={a.id} style={{ background: '#fff', borderRadius: 16, padding: 14, border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                <span style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--accent-text)', background: 'var(--accent-soft)', padding: '2px 8px', borderRadius: 999 }}>{a.category}</span>
                {a.isNew && <span style={{ fontSize: 10, fontWeight: 700, color: '#fff', background: 'var(--accent-text)', padding: '2px 7px', borderRadius: 999 }}>NEW</span>}
              </div>
              <div className="font-display" style={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a' }}>{a.title}</div>
              <p style={{ fontSize: 12, color: '#64748b', marginTop: 4, lineHeight: 1.4 }}>{a.summary}</p>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

/* 5. HOSTEL */
export function HostelScreen({ onBack }) {
  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <BackBtn onBack={onBack} />
      <div style={{ background: 'var(--hero-bg)', borderRadius: 22, padding: 18, color: '#fff' }}>
        <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.8 }}>HOSTEL DETAILS</div>
        <div className="font-display" style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>No Hostel Allocation Found</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14 }}>
          <div style={{ padding: 10, borderRadius: 12, background: 'rgba(255,255,255,0.14)' }}>
            <div style={{ fontSize: 11, opacity: 0.8 }}>Seater</div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>—</div>
          </div>
          <div style={{ padding: 10, borderRadius: 12, background: 'rgba(255,255,255,0.14)' }}>
            <div style={{ fontSize: 11, opacity: 0.8 }}>Room No</div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>—</div>
          </div>
        </div>
      </div>
      <div style={{ background: '#fff', borderRadius: 18, padding: 20, textAlign: 'center', border: '1px solid var(--border-subtle)' }}>
        <Building2 size={28} color="var(--accent-text)" style={{ margin: '0 auto 8px' }} />
        <div className="font-display" style={{ fontSize: 14.5, fontWeight: 700 }}>Day Scholar / Unallocated</div>
        <p style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>Hostel allocation updates appear here automatically.</p>
      </div>
    </div>
  );
}

/* 6. ACCOUNTS */
export function AccountsScreen({ onBack }) {
  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <BackBtn onBack={onBack} />
      <div style={{ background: 'var(--hero-bg)', borderRadius: 22, padding: 18, color: '#fff' }}>
        <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.8 }}>ACCOUNT DETAILS</div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 6 }}>
          <div>
            <div style={{ fontSize: 12, opacity: 0.8 }}>Pending Dues</div>
            <div className="tabular font-display" style={{ fontSize: 30, fontWeight: 800 }}>₹0</div>
          </div>
          <span style={{ padding: '4px 10px', borderRadius: 999, background: 'rgba(22,163,74,0.25)', color: '#bbf7d0', fontSize: 11.5, fontWeight: 700 }}>
            ● Fee Status: Paid
          </span>
        </div>
      </div>
      <div style={{ background: '#fff', borderRadius: 16, padding: 15, border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 13.5, fontWeight: 600, color: '#475569' }}>Fees Extension Taken</span>
        <span className="font-display" style={{ fontWeight: 700, color: '#0f172a' }}>No</span>
      </div>
      <div style={{ background: '#fff', borderRadius: 16, padding: 15, border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 13.5, fontWeight: 600, color: '#475569' }}>Other Pending Dues</span>
        <span className="tabular font-display" style={{ fontWeight: 700, color: '#16a34a' }}>₹0</span>
      </div>
    </div>
  );
}

/* 7. EVENTS */
export function EventsScreen({ onBack }) {
  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <BackBtn onBack={onBack} />
      <div style={{ background: '#fff', borderRadius: 20, padding: 34, textAlign: 'center', border: '1px solid var(--border-subtle)' }}>
        <Calendar size={32} color="var(--accent-text)" style={{ margin: '0 auto 10px' }} />
        <div className="font-display" style={{ fontSize: 16, fontWeight: 800 }}>No Upcoming Events</div>
        <p style={{ fontSize: 12.5, color: '#64748b', marginTop: 4 }}>Campus fests and workshops will appear here.</p>
      </div>
    </div>
  );
}

/* 8. SRMS & QUERIES */
export function QueriesScreen({ onBack }) {
  const { isLive } = useStudentData();
  const [rating, setRating] = useState(0);
  const [saved, setSaved] = useState(false);
  const [issueRegarding, setIssueRegarding] = useState('Academics / Attendance');
  const [otpTarget, setOtpTarget] = useState('Mobile');
  const [fileName, setFileName] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <BackBtn onBack={onBack} />
      <div style={{ background: '#fff', borderRadius: 20, padding: 16, border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div className="font-display" style={{ fontSize: 14.5, fontWeight: 800, color: '#0f172a' }}>
          Raise SRMS Request
        </div>
        <select
          value={issueRegarding}
          onChange={(e) => setIssueRegarding(e.target.value)}
          style={{ width: '100%', padding: '10px 12px', borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12.5, fontWeight: 600, background: '#f8fafc', color: '#0f172a' }}
        >
          <option value="Academics / Attendance">Issue Regarding: Academics / Attendance</option>
          <option value="Accounts / Fee Receipt">Issue Regarding: Accounts / Fee Receipt</option>
          <option value="Examination / DMC">Issue Regarding: Examination / DMC</option>
          <option value="Hostel / Transport">Issue Regarding: Hostel / Transport</option>
        </select>
        <textarea
          rows={2}
          placeholder="Enter issue description..."
          style={{ width: '100%', padding: 10, borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12.5, outline: 'none', resize: 'none' }}
        />
        <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 12px', borderRadius: 12, border: '1px dashed #cbd5e1', background: '#f8fafc', fontSize: 12, color: '#475569', cursor: 'pointer' }}>
          <span>{fileName || 'Attach File (PDF / JPEG, Max 1 MB)'}</span>
          <span style={{ color: 'var(--accent-text)', fontWeight: 700 }}>Browse</span>
          <input type="file" accept=".pdf,.jpg,.jpeg" style={{ display: 'none' }} onChange={(e) => setFileName(e.target.files?.[0]?.name || '')} />
        </label>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {['Mobile', 'Email'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setOtpTarget(m)}
                style={{
                  padding: '6px 10px',
                  borderRadius: 999,
                  border: otpTarget === m ? '1.5px solid var(--accent-text)' : '1px solid #e2e8f0',
                  background: otpTarget === m ? 'var(--accent-soft)' : '#fff',
                  color: otpTarget === m ? 'var(--accent-dark)' : '#64748b',
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                OTP: {m}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setOtpSent(true)}
            style={{
              padding: '7px 12px',
              borderRadius: 999,
              border: 'none',
              background: otpSent ? '#dcfce7' : 'var(--accent-text)',
              color: otpSent ? '#15803d' : '#fff',
              fontSize: 11.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {otpSent ? `OTP Sent (${otpTarget}) ✓` : 'Get OTP'}
          </button>
        </div>
      </div>
      {!isLive && !saved && (
        <div style={{ background: '#fff', borderRadius: 18, padding: 16, border: '1px solid #fcd34d' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#d97706' }}>SRMS • RATE CLOSED REQUEST (SW-489814)</div>
          <div className="font-display" style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>Rate your resolved Hostel ticket</div>
          <div style={{ display: 'flex', gap: 8, margin: '10px 0' }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} onClick={() => setRating(n)} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
                <Star size={22} fill={n <= rating ? '#f59e0b' : 'transparent'} color={n <= rating ? '#f59e0b' : '#cbd5e1'} />
              </button>
            ))}
          </div>
          <button
            onClick={() => rating > 0 && setSaved(true)}
            style={{ width: '100%', height: 38, borderRadius: 999, border: 'none', background: rating > 0 ? 'var(--accent-text)' : '#e2e8f0', color: rating > 0 ? '#fff' : '#64748b', fontWeight: 700, cursor: 'pointer' }}
          >
            Save Rating
          </button>
        </div>
      )}
      {(isLive ? [] : QUERIES).map((q) => (
        <div key={q.id} style={{ background: '#fff', borderRadius: 18, padding: 15, border: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className="tabular font-display" style={{ fontWeight: 700, color: 'var(--accent-text)' }}>{q.id}</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#16a34a', background: '#ecfdf5', padding: '2px 8px', borderRadius: 999 }}>{q.status}</span>
          </div>
          <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 3 }}>{q.type} • {q.date}</div>
          <p style={{ fontSize: 12.5, color: '#0f172a', marginTop: 8 }}>{q.subject}</p>
          <div style={{ marginTop: 8, padding: 9, borderRadius: 10, background: '#f4f7fb', fontSize: 11.5, color: '#475569' }}>
            <strong>Reply:</strong> {q.reply}
          </div>
        </div>
      ))}
    </div>
  );
}

/* 9. FEEDBACK */
export function FeedbackScreen({ onBack }) {
  const [sent, setSent] = useState(false);
  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <BackBtn onBack={onBack} />
      <div style={{ background: '#fff', borderRadius: 20, padding: 18, border: '1px solid var(--border-subtle)' }}>
        <p style={{ fontSize: 12.5, color: '#64748b' }}>Report bugs or share suggestions for CUIMS.</p>
        <textarea
          rows={4}
          placeholder="Write your feedback..."
          style={{ width: '100%', marginTop: 12, padding: 12, borderRadius: 12, border: '1px solid #cbd5e1', fontSize: 13, outline: 'none' }}
        />
        <button
          onClick={() => setSent(true)}
          style={{ marginTop: 12, width: '100%', height: 44, borderRadius: 999, border: 'none', background: 'var(--accent-text)', color: '#fff', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, cursor: 'pointer' }}
        >
          <Send size={15} /> {sent ? 'Feedback Sent!' : 'Submit Feedback'}
        </button>
      </div>
    </div>
  );
}

/* 10. SETTINGS */
export function SettingsScreen({ onBack, onReplayTour, theme = 'crimson', onChangeTheme }) {
  const themes = [
    {
      id: 'crimson',
      name: 'CU Crimson',
      desc: 'Red & White',
      bg: '#f8f4f5',
      accent: '#d9232e',
    },
    {
      id: 'mono',
      name: 'Obsidian Blue',
      desc: 'Black, White & Blue',
      bg: '#050507',
      accent: '#2563eb',
    },
  ];

  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <BackBtn onBack={onBack} />

      {/* First Option: Theme Selector */}
      <div style={{ background: '#fff', borderRadius: 20, padding: 16, border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
        <div className="font-display" style={{ fontSize: 14.5, fontWeight: 800, color: '#0f172a' }}>
          Appearance & Theme
        </div>
        <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 2, marginBottom: 12 }}>
          Choose your dominant portal color style
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {themes.map((t) => {
            const active = theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onChangeTheme?.(t.id)}
                style={{
                  padding: '12px 12px',
                  borderRadius: 16,
                  border: active ? `2px solid ${t.accent}` : '1.5px solid #e2e8f0',
                  background: active ? (t.id === 'mono' ? '#f4f4f5' : 'var(--accent-soft)') : '#f8fafc',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <span style={{ width: 16, height: 16, borderRadius: '50%', background: t.accent, display: 'inline-block' }} />
                    <span style={{ width: 16, height: 16, borderRadius: '50%', background: '#ffffff', border: '1px solid #cbd5e1', display: 'inline-block', marginLeft: -8 }} />
                  </div>
                  {active && (
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 800,
                        color: '#ffffff',
                        background: t.accent,
                        padding: '2px 7px',
                        borderRadius: 999,
                      }}
                    >
                      Active
                    </span>
                  )}
                </div>
                <div>
                  <div className="font-display" style={{ fontSize: 13.5, fontWeight: 800, color: '#0f172a' }}>
                    {t.name}
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: '#64748b' }}>
                    {t.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--border-subtle)', overflow: 'hidden', boxShadow: 'var(--shadow-card)' }}>
        <div style={{ padding: 15, borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: 12 }}>
          <Lock size={18} color="var(--accent-text)" />
          <div>
            <div className="font-display" style={{ fontSize: 14, fontWeight: 700 }}>Change Password</div>
            <div style={{ fontSize: 11.5, color: '#64748b' }}>Update CUIMS & Internet password</div>
          </div>
        </div>
        <div style={{ padding: 15, borderBottom: onReplayTour ? '1px solid #f1f5f9' : 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
          <Shield size={18} color="#16a34a" />
          <div>
            <div className="font-display" style={{ fontSize: 14, fontWeight: 700 }}>Privacy Policy</div>
            <div style={{ fontSize: 11.5, color: '#64748b' }}>How your student information is used</div>
          </div>
        </div>
        {onReplayTour && (
          <button
            type="button"
            onClick={onReplayTour}
            style={{ width: '100%', padding: 15, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', textAlign: 'left', cursor: 'pointer' }}
          >
            <div>
              <div className="font-display" style={{ fontSize: 14, fontWeight: 700, color: 'var(--accent-text)' }}>Replay App Tutorial</div>
              <div style={{ fontSize: 11.5, color: '#64748b' }}>View the 4-step quick tour again</div>
            </div>
            <ChevronRight size={16} color="#94a3b8" />
          </button>
        )}
      </div>
    </div>
  );
}

/* 11. PROFILE / VIRTUAL ID */
export function ProfileScreen({ onBack, libraryTrigger = 0 }) {
  const { student: STUDENT, isLive } = useStudentData();
  const [showLibraryCard, setShowLibraryCard] = useState(false);
  const [profileTab, setProfileTab] = useState('personal');
  const prevTriggerRef = React.useRef(libraryTrigger);

  React.useEffect(() => {
    if (libraryTrigger > prevTriggerRef.current) {
      prevTriggerRef.current = libraryTrigger;
      setShowLibraryCard(true);
    }
  }, [libraryTrigger]);

  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <BackBtn onBack={onBack} />
      <div
        style={{
          backgroundImage: 'url(/assets/profile-bg.jpg)',
          backgroundSize: '106% 106%',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          borderRadius: 30,
          padding: '96px 22px 54px',
          minHeight: 330,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          color: '#0f172a',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          border: '1.5px solid rgba(217, 35, 46, 0.14)',
          boxShadow: '0 14px 34px rgba(15, 23, 42, 0.08)',
        }}
      >
        {/* Horizontal Profile Layout: Avatar Left + Name & UID/Sem Right */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            textAlign: 'left',
          }}
        >
          <div
            style={{
              width: 74,
              height: 74,
              borderRadius: 22,
              background: 'var(--accent-soft)',
              border: '2.5px solid #ffffff',
              color: 'var(--accent-dark)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 25,
              fontWeight: 800,
              boxShadow: '0 10px 24px rgba(15, 23, 42, 0.12)',
              flexShrink: 0,
            }}
          >
            AD
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="font-display" style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
              {STUDENT.fullName}
            </div>
            <div
              className="tabular"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                marginTop: 6,
                padding: '4px 12px',
                borderRadius: 999,
                background: 'var(--accent-track)',
                color: '#1e293b',
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              <span>{STUDENT.uid}</span>
              <span style={{ opacity: 0.35 }}>|</span>
              <span>{STUDENT.semester}</span>
            </div>
            <div style={{ fontSize: 11.5, fontWeight: 600, color: '#475569', marginTop: 7, lineHeight: 1.3 }}>
              {STUDENT.program}
            </div>
          </div>
        </div>
      </div>

      {/* Rotated 90° Landscape Library Card Modal — Pure Black BG, Centered & Larger */}
      {showLibraryCard &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            onClick={() => setShowLibraryCard(false)}
            className="anim-backdrop"
            style={{
              position: 'fixed',
              inset: 0,
              background: '#000000',
              zIndex: 999,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 16,
              overflow: 'hidden',
            }}
          >
            <style>{`
              @keyframes libraryCardPopUp {
                0% {
                  opacity: 0;
                  transform: translateY(100vh) scale(0.82) rotate(90deg);
                }
                68% {
                  opacity: 1;
                  transform: translateY(-10px) scale(1.02) rotate(90deg);
                }
                100% {
                  opacity: 1;
                  transform: translateY(0) scale(1) rotate(90deg);
                }
              }
            `}</style>

            {/* Rotated Landscape Card Wrapper — Larger & Dead-Center */}
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                width: 'min(82vh, 540px)',
                height: 'min(88vw, 336px)',
                background: '#ffffff',
                borderRadius: 28,
                overflow: 'hidden',
                border: '1px solid var(--border-subtle)',
                boxShadow: '0 30px 80px rgba(255, 255, 255, 0.12)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                animation: 'libraryCardPopUp 0.54s cubic-bezier(0.22, 1.24, 0.36, 1) both',
                transformOrigin: 'center center',
                flexShrink: 0,
              }}
            >
              {/* Top Row: CU Logo Left + Large Prominent Barcode Scanner Top-Right */}
              <div
                style={{
                  padding: '18px 22px 14px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: 16,
                  borderBottom: '1px solid var(--border-subtle)',
                }}
              >
                <div>
                  <img
                    src="/assets/cu-logo.png"
                    alt="Chandigarh University"
                    style={{ height: 46, width: 'auto', display: 'block' }}
                  />
                  <span
                    style={{
                      display: 'inline-block',
                      marginTop: 8,
                      padding: '4px 12px',
                      borderRadius: 999,
                      background: 'var(--accent-soft)',
                      color: 'var(--accent-text)',
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: '0.06em',
                    }}
                  >
                    LIBRARY CARD
                  </span>
                </div>

                {/* Large Scan-Ready Barcode (Top-Right) */}
                <div
                  style={{
                    background: '#ffffff',
                    border: '1.5px solid #e2e8f0',
                    borderRadius: 16,
                    padding: '10px 14px 7px',
                    textAlign: 'center',
                    flexShrink: 0,
                    boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)',
                  }}
                >
                  <svg width="232" height="74" viewBox="0 0 232 74" style={{ display: 'block' }}>
                    {[
                      2, 6, 12, 16, 22, 28, 33, 39, 45, 51, 57, 63, 69, 75, 81, 87, 93, 99, 105, 111,
                      117, 123, 129, 135, 141, 147, 153, 159, 165, 171, 177, 183, 189, 195, 201, 207, 213, 220, 226,
                    ].map((x, idx) => (
                      <rect
                        key={x}
                        x={x}
                        y={0}
                        width={idx % 3 === 0 ? 3.5 : idx % 2 === 0 ? 2.4 : 1.5}
                        height={74}
                        fill="#0f172a"
                      />
                    ))}
                  </svg>
                  <div
                    className="tabular font-display"
                    style={{ fontSize: 12, fontWeight: 800, color: '#0f172a', marginTop: 4, letterSpacing: '0.14em' }}
                  >
                    {STUDENT.uid}
                  </div>
                </div>
              </div>

              {/* Middle Landscape Details Row: Avatar + Student Info */}
              <div style={{ padding: '12px 22px 14px', display: 'flex', alignItems: 'center', gap: 18 }}>
                <div
                  style={{
                    width: 72,
                    height: 78,
                    borderRadius: 18,
                    border: '2px solid var(--accent-text)',
                    background: 'linear-gradient(135deg, #fef2f2, #fee2e2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 24,
                    fontWeight: 800,
                    color: 'var(--accent-text)',
                    flexShrink: 0,
                  }}
                >
                  AD
                </div>

                <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 5, fontSize: 12.5 }}>
                  <div className="font-display" style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>
                    {STUDENT.fullName}
                  </div>
                  <div style={{ color: '#475569', fontWeight: 600 }}>
                    <strong style={{ color: '#0f172a' }}>Course:</strong> {STUDENT.program}
                  </div>
                  <div style={{ display: 'flex', gap: 16, color: '#475569', fontWeight: 600 }}>
                    <span><strong style={{ color: '#0f172a' }}>Sem:</strong> 4</span>
                    <span><strong style={{ color: '#0f172a' }}>Type:</strong> Day-Scholar</span>
                  </div>
                </div>
              </div>

              {/* CU Red & Black Footer Strip */}
              <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', fontSize: 10.5, fontWeight: 700, color: '#ffffff' }}>
                <div style={{ background: 'var(--accent-text)', padding: '9px 14px', textAlign: 'center' }}>
                  CENTRAL LIBRARY • CHANDIGARH UNIVERSITY
                </div>
                <div style={{ background: '#0f172a', padding: '9px 10px', textAlign: 'center' }}>
                  www.cuchd.in
                </div>
              </div>
            </div>

            <div
              style={{
                position: 'fixed',
                bottom: 24,
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'center',
                pointerEvents: 'none',
                zIndex: 1001,
              }}
            >
              <button
                type="button"
                onClick={() => setShowLibraryCard(false)}
                className="font-display"
                style={{
                  pointerEvents: 'auto',
                  padding: '11px 30px',
                  borderRadius: 999,
                  border: 'none',
                  background: '#ffffff',
                  color: '#0f172a',
                  fontSize: 13.5,
                  fontWeight: 700,
                  letterSpacing: '-0.01em',
                  boxShadow: '0 10px 28px rgba(255, 255, 255, 0.18)',
                  cursor: 'pointer',
                }}
              >
                Close
              </button>
            </div>
          </div>,
          document.body
        )}

      {/* Clean 5-Section Pill Bar */}
      <div
        className="no-scrollbar"
        style={{
          display: 'flex',
          gap: 8,
          overflowX: 'auto',
          padding: '2px 2px 4px',
        }}
      >
        {[
          { id: 'personal', label: 'Personal Info' },
          { id: 'qualification', label: 'Qualification' },
          { id: 'contact', label: 'Contact' },
          { id: 'facility', label: 'Facility Availed' },
          { id: 'accounts', label: 'Accounts' },
        ].map((tab) => {
          const active = profileTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setProfileTab(tab.id)}
              className="font-display"
              style={{
                padding: '9px 15px',
                borderRadius: 999,
                border: active ? 'none' : '1px solid var(--border-subtle)',
                background: active ? 'var(--btn-grad)' : '#ffffff',
                color: active ? '#ffffff' : '#475569',
                fontSize: 12,
                fontWeight: 700,
                whiteSpace: 'nowrap',
                flexShrink: 0,
                boxShadow: active ? 'var(--btn-shadow)' : '0 2px 8px rgba(15, 23, 42, 0.04)',
                cursor: 'pointer',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Section 1: Personal Info */}
      {profileTab === 'personal' && (
        <div className="anim-tab" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ background: '#fff', borderRadius: 22, padding: 16, border: '1px solid var(--border-subtle)' }}>
            <div className="font-display" style={{ fontSize: 14.5, fontWeight: 800, color: '#0f172a', marginBottom: 10 }}>
              Student Personal Information
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                { label: "Father's Name", val: STUDENT.fatherName || '—' },
                { label: 'Mother Name', val: STUDENT.motherName || '—' },
                { label: 'D.O.B.', val: STUDENT.dob || '—' },
                { label: 'Blood Group', val: STUDENT.bloodGroup || '—' },
                { label: 'Admission Year', val: STUDENT.admissionYear || '—' },
                { label: 'Current Section', val: STUDENT.section || '—' },
                { label: 'Program Code', val: STUDENT.programCode || '—' },
                { label: 'Student Status', val: STUDENT.status || 'Active' },
              ].map((item) => (
                <div key={item.label} style={{ padding: '9px 11px', borderRadius: 13, background: '#f8fafc' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>{item.label}</div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a', marginTop: 2 }}>{item.val}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 10, padding: '9px 11px', borderRadius: 13, background: '#f8fafc' }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>University & Address</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#334155', marginTop: 2 }}>
                {STUDENT.address || 'CU Campus, Gharuan, Mohali, Punjab'}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div style={{ background: '#fff', borderRadius: 18, padding: 14, border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: '#64748b' }}>STUDENT MENTOR</div>
              <div className="font-display" style={{ fontSize: 13.5, fontWeight: 800, color: '#0f172a', marginTop: 4 }}>{STUDENT.mentor?.name || 'Faculty Mentor'}</div>
              <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 2 }}>{STUDENT.mentor?.email || 'mentor@cumail.in'}</div>
            </div>
            <div style={{ background: '#fff', borderRadius: 18, padding: 14, border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: '#64748b' }}>SUSPENSION DETAILS</div>
              <div className="font-display" style={{ fontSize: 13.5, fontWeight: 800, color: '#16a34a', marginTop: 4 }}>No Records</div>
              <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 2 }}>Good Standing</div>
            </div>
          </div>
        </div>
      )}

      {/* Section 2: Qualification */}
      {profileTab === 'qualification' && (
        <div className="anim-tab" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {(isLive && (!STUDENT.qualifications || STUDENT.qualifications.length === 0)) ? (
            <div style={{ background: '#fff', borderRadius: 20, padding: 22, textAlign: 'center', border: '1px solid var(--border-subtle)', fontSize: 12.5, color: '#64748b' }}>
              No Qualification Records Found on CUIMS
            </div>
          ) : (isLive ? STUDENT.qualifications : [
            { level: 'Class XII (Senior Secondary)', board: 'CBSE Board • 2025', score: '88.4%' },
            { level: 'Class X (Secondary)', board: 'CBSE Board • 2023', score: '91.2%' },
          ]).map((q) => (
            <div key={q.level} style={{ background: '#fff', borderRadius: 20, padding: 16, border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <div>
                <div className="font-display" style={{ fontSize: 14, fontWeight: 800, color: '#0f172a' }}>{q.level}</div>
                <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{q.board} • {q.score}</div>
              </div>
              <span style={{ padding: '4px 10px', borderRadius: 999, background: '#ecfdf5', color: '#16a34a', fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
                Verified
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Section 3: Contact */}
      {profileTab === 'contact' && (
        <div className="anim-tab" style={{ background: '#fff', borderRadius: 22, padding: 16, border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="font-display" style={{ fontSize: 14.5, fontWeight: 800, color: '#0f172a' }}>
            Contact Details
          </div>
          {(STUDENT.contacts && STUDENT.contacts.length > 0 ? STUDENT.contacts : [
            { role: 'Student', phone: '—', email: `${STUDENT.uid}@cuchd.in` },
            { role: 'Father', phone: '—', email: '—' },
            { role: 'Mother', phone: '—', email: '—' },
          ]).map((c) => (
            <div key={c.role} style={{ padding: '11px 12px', borderRadius: 14, background: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <span className="font-display" style={{ fontSize: 13, fontWeight: 800, color: '#0f172a' }}>{c.role}</span>
              <div style={{ textAlign: 'right', fontSize: 11.5, color: '#475569', fontWeight: 600 }}>
                <div className="tabular">{c.phone}</div>
                <div style={{ color: '#64748b' }}>{c.email}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Section 4: Facility Availed */}
      {profileTab === 'facility' && (
        <div className="anim-tab" style={{ background: '#fff', borderRadius: 22, padding: 16, border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="font-display" style={{ fontSize: 14.5, fontWeight: 800, color: '#0f172a' }}>
            Facilities Availed
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
            {(isLive && (!STUDENT.facilities || STUDENT.facilities.length === 0)) ? (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '10px 0', fontSize: 12.5, color: '#64748b' }}>
                No Facilities Record Found on CUIMS
              </div>
            ) : (isLive ? STUDENT.facilities : [
              { name: 'Central Library', status: 'Active' },
              { name: 'CU Wi-Fi Access', status: 'Active' },
              { name: 'CU LMS SSO', status: 'Active' },
              { name: 'E-Buggie Shuttle', status: 'Consented' },
              { name: 'Hostel', status: 'Day Scholar' },
              { name: 'Bus Transport', status: 'Not Opted' },
            ]).map((f) => (
              <div key={f.name} style={{ padding: '10px 12px', borderRadius: 14, background: '#f8fafc' }}>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a' }}>{f.name}</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-text)', marginTop: 2 }}>{f.status}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section 5: Accounts */}
      {profileTab === 'accounts' && (
        <div className="anim-tab" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ background: 'var(--hero-bg)', borderRadius: 22, padding: 18, color: '#fff', boxShadow: 'var(--hero-shadow)' }}>
            <div style={{ fontSize: 10.5, fontWeight: 700, opacity: 0.85 }}>ACCOUNT SUMMARY</div>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 6 }}>
              <div>
                <div style={{ fontSize: 12, opacity: 0.8 }}>Pending Dues</div>
                <div className="tabular font-display" style={{ fontSize: 28, fontWeight: 800 }}>₹0</div>
              </div>
              <span style={{ padding: '4px 10px', borderRadius: 999, background: 'rgba(22,163,74,0.28)', color: '#bbf7d0', fontSize: 11.5, fontWeight: 700 }}>
                ● Fee Status: Paid
              </span>
            </div>
          </div>
          {[
            { label: 'Fees Extension Taken', val: 'No', color: '#0f172a' },
            { label: 'Other Pending Dues', val: '₹0', color: '#16a34a' },
            { label: 'Last Receipt Status', val: 'Verified', color: '#16a34a' },
          ].map((row) => (
            <div key={row.label} style={{ background: '#fff', borderRadius: 16, padding: 14, border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#475569' }}>{row.label}</span>
              <span className="tabular font-display" style={{ fontWeight: 700, color: row.color }}>{row.val}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
