import React, { useState } from 'react';
import {
  ChevronRight,
  MapPin,
  User,
  CalendarCheck,
  Layers,
  GraduationCap,
  Mail,
  ClipboardList,
  CalendarDays,
  MessageCircle,
  Monitor,
  Network,
  Shield,
  BookOpen,
} from 'lucide-react';
import { TODAY_CLASSES } from '../data/mockData';
import { useStudentData } from '../context/StudentDataContext';

function getAttendanceColor(pct) {
  if (pct === null) return '#94a3b8';
  if (pct === 75) return '#ca8a04';
  if (pct > 75) {
    // 76 -> lighter green (44%), 100 -> deep dark green (22%)
    const t = Math.min(1, (pct - 75) / 25);
    const lightness = Math.round(44 - t * 22);
    return `hsl(142, 74%, ${lightness}%)`;
  }
  // Below 75: 74 -> lighter red (56%), 40 or lower -> deep dark red (30%)
  const t = Math.min(1, (75 - pct) / 35);
  const lightness = Math.round(56 - t * 26);
  return `hsl(0, 78%, ${lightness}%)`;
}

export default function HomeScreen({ onNavigate }) {
  const { student: STUDENT, attendance: SUBJECTS_ATTENDANCE, timetable, isLive } = useStudentData();
  const now = new Date();
  const hour = now.getHours();
  const nowMin = hour * 60 + now.getMinutes();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const todayName = days[now.getDay()];
  const activeClasses = isLive
    ? timetable.filter((c) => c.day === todayName)
    : TODAY_CLASSES;
  const currentClass =
    activeClasses.find((c) => c.startMin && c.endMin && nowMin >= c.startMin && nowMin < c.endMin) ||
    activeClasses.find((c) => c.startMin && nowMin < c.startMin) ||
    activeClasses[0] || {
      code: 'CUIMS',
      name: 'No Classes Scheduled Today',
      room: 'Campus',
      faculty: STUDENT.name,
      time: '09:30 AM - 04:25 PM',
    };
  const totalAttended = SUBJECTS_ATTENDANCE.reduce((a, b) => a + (b.attended || 0), 0);
  const totalDelivered = SUBJECTS_ATTENDANCE.reduce((a, b) => a + (b.total || 0), 0);
  const overallPct = totalDelivered > 0 ? Math.round((totalAttended / totalDelivered) * 100) : 0;

  return (
    <div style={{ padding: '8px 18px 34px', display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Clean Greeting */}
      <h2 className="font-display" style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', marginTop: 2 }}>
        {greeting}, <span style={{ color: 'var(--accent-text)' }}>{STUDENT.name}</span>
      </h2>

      {/* LIVE TIMETABLE HERO CARD */}
      <div
        style={{
          background: 'var(--hero-bg)',
          borderRadius: 24,
          padding: 18,
          color: '#ffffff',
          border: '1px solid rgba(255, 255, 255, 0.18)',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: 'var(--hero-shadow)',
        }}
      >
        {/* Subtle CU Gear-Crest Watermark */}
        <svg
          width="132"
          height="132"
          viewBox="0 0 100 100"
          fill="none"
          style={{
            position: 'absolute',
            right: -24,
            top: -24,
            opacity: 0.08,
            pointerEvents: 'none',
          }}
        >
          <circle cx="50" cy="50" r="24" stroke="#ffffff" strokeWidth="7" strokeDasharray="10 6" />
          <circle cx="50" cy="50" r="12" stroke="#ffffff" strokeWidth="2.5" />
        </svg>

        {/* Top Row with CU Crimson Micro-Accent */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            position: 'relative',
            zIndex: 1,
          }}
        >
          <span
            className="font-display"
            style={{
              fontSize: 9.5,
              fontWeight: 800,
              letterSpacing: '0.05em',
              color: '#ffffff',
              background: 'var(--accent-text)',
              padding: '2.5px 7px',
              borderRadius: 999,
            }}
          >
            CU
          </span>
          <span
            className="tabular"
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: 'rgba(255, 255, 255, 0.88)',
              letterSpacing: '0.03em',
            }}
          >
            {currentClass.code}
          </span>
        </div>

        {/* Subject */}
        <div style={{ marginTop: 8, position: 'relative', zIndex: 1 }}>
          <h3 className="font-display" style={{ fontSize: 22.5, fontWeight: 800, color: '#ffffff', lineHeight: 1.15 }}>
            {currentClass.subject}
          </h3>
        </div>

        {/* Room & Faculty */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginTop: 10,
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              padding: '4px 10px',
              borderRadius: 999,
              background: '#ffffff',
              color: 'var(--accent-text)',
              fontSize: 11,
              fontWeight: 800,
            }}
          >
            <MapPin size={11.5} /> {currentClass.room.replace('Block-', '').replace('-', ', ')}
          </div>

          <div style={{ width: 1, height: 14, background: 'rgba(255, 255, 255, 0.3)' }} />

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              fontSize: 12,
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.92)',
            }}
          >
            <User size={12.5} color="rgba(255, 255, 255, 0.85)" /> {currentClass.faculty.split(' (')[0]}
          </div>
        </div>

        {/* Duration Line with Start & End Time */}
        <div
          style={{
            marginTop: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            position: 'relative',
            zIndex: 1,
          }}
        >
          <span className="tabular font-display" style={{ fontSize: 12, fontWeight: 700, color: '#ffffff', flexShrink: 0 }}>
            10:20 AM
          </span>
          <div
            style={{
              flex: 1,
              height: 6,
              borderRadius: 999,
              background: 'rgba(255, 255, 255, 0.25)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: '44%',
                height: '100%',
                borderRadius: 999,
                background: '#ffffff',
              }}
            />
          </div>
          <span className="tabular font-display" style={{ fontSize: 12, fontWeight: 700, color: '#ffffff', flexShrink: 0 }}>
            11:10 AM
          </span>
        </div>
      </div>

      {/* Two Apple-Style Side-by-Side Pill Buttons */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <button
          type="button"
          onClick={() => onNavigate?.('timetable')}
          style={{
            background: '#ffffff',
            borderRadius: 999,
            padding: '8px 12px',
            border: '1px solid #f2e2e5',
            boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            textAlign: 'left',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: 'var(--accent-soft)',
              color: 'var(--accent-text)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Layers size={14} />
          </div>
          <div style={{ fontSize: 12.5, lineHeight: 1.1 }}>
            <span className="tabular font-display" style={{ fontWeight: 800, color: '#0f172a' }}>
              {activeClasses.length} {activeClasses.length === 1 ? 'Class' : 'Classes'}
            </span>{' '}
            <span style={{ fontWeight: 500, color: '#64748b', fontSize: 11.5 }}>today</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate?.('attendance')}
          style={{
            background: '#ffffff',
            borderRadius: 999,
            padding: '8px 12px',
            border: '1px solid #f2e2e5',
            boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            textAlign: 'left',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: '#ecfdf5',
              color: '#16a34a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <CalendarCheck size={14} />
          </div>
          <div style={{ fontSize: 12.5, lineHeight: 1.1 }}>
            <span className="tabular font-display" style={{ fontWeight: 800, color: '#0f172a' }}>
              {overallPct}%
            </span>{' '}
            <span style={{ fontWeight: 500, color: '#64748b', fontSize: 11.5 }}>till today</span>
          </div>
        </button>
      </div>

      {/* Attendance Section — Horizontal Scrollable Rounded Squares */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <h3 className="font-display" style={{ fontSize: 16.5, fontWeight: 800, color: 'var(--canvas-text)' }}>
            Attendance
          </h3>
          <button
            type="button"
            onClick={() => onNavigate?.('attendance')}
            style={{
              background: 'transparent',
              border: 'none',
              fontSize: 12.5,
              fontWeight: 600,
              color: 'var(--accent-text)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 2,
              cursor: 'pointer',
            }}
          >
            View All <ChevronRight size={14} />
          </button>
        </div>

        <div
          className="no-scrollbar"
          style={{
            display: 'flex',
            gap: 12,
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            paddingBottom: 4,
          }}
        >
          {SUBJECTS_ATTENDANCE.map((sub) => {
            const pct = sub.total > 0 ? Math.round((sub.attended / sub.total) * 100) : null;
            const pctColor = getAttendanceColor(pct);
            const pctBg =
              pct === null
                ? '#f1f5f9'
                : pct > 75
                ? '#ecfdf5'
                : pct === 75
                ? '#fefce8'
                : '#fef2f2';

            const SubjectIcon =
              sub.code === '25CSH-276'
                ? Monitor
                : sub.code === '25CSH-282'
                ? Network
                : sub.code === '25CSH-290'
                ? Shield
                : sub.code === '25CSH-232'
                ? Layers
                : BookOpen;

            return (
              <div
                key={sub.code}
                onClick={() => onNavigate?.('attendance')}
                style={{
                  width: 158,
                  height: 158,
                  flexShrink: 0,
                  scrollSnapAlign: 'start',
                  background: '#ffffff',
                  borderRadius: 24,
                  padding: 14,
                  border: `1.5px solid ${pct !== null && pct < 75 ? '#fecaca' : '#eed8dc'}`,
                  boxShadow: '0 8px 20px rgba(15, 23, 42, 0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                }}
              >
                {/* Top: Icon Badge + Tinted % Pill */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 11,
                      background: 'var(--accent-soft)',
                      color: 'var(--accent-text)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <SubjectIcon size={17} strokeWidth={1.9} />
                  </div>

                  <span
                    className="tabular"
                    style={{
                      fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', var(--font-display)",
                      fontSize: 13.5,
                      fontWeight: 800,
                      color: pctColor,
                      background: pctBg,
                      padding: '4px 9px',
                      borderRadius: 999,
                      display: 'inline-flex',
                      alignItems: 'baseline',
                    }}
                  >
                    {pct !== null ? (
                      <>
                        <span>{pct}</span>
                        <span style={{ fontSize: 9.5, fontWeight: 700, marginLeft: 1 }}>%</span>
                      </>
                    ) : (
                      '—'
                    )}
                  </span>
                </div>

                {/* Middle: Full Subject Name */}
                <div>
                  <div
                    className="font-display"
                    style={{
                      fontSize: 13.5,
                      fontWeight: 700,
                      color: '#0f172a',
                      lineHeight: 1.25,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {sub.name}
                  </div>
                </div>

                {/* Bottom: Attended Count + Progress Bar */}
                <div>
                  <div className="tabular" style={{ fontSize: 11, fontWeight: 600, color: '#64748b' }}>
                    {sub.total > 0 ? `${sub.attended} / ${sub.total} classes` : 'No classes yet'}
                  </div>
                  <div
                    style={{
                      height: 5,
                      borderRadius: 999,
                      background: 'var(--accent-track)',
                      marginTop: 6,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${pct ?? 0}%`,
                        height: '100%',
                        borderRadius: 999,
                        background: 'var(--accent-text)',
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Realistic Braided Rope with 4 Identical Hanging Squircle Cards */}
      <section style={{ position: 'relative', paddingTop: 2 }}>
        {/* Unified Rope + Knots + Vertical Strings SVG */}
        <svg
          viewBox="0 0 354 52"
          preserveAspectRatio="none"
          style={{
            width: '100%',
            height: 52,
            display: 'block',
            overflow: 'visible',
            filter: 'drop-shadow(0 3px 3px rgba(15, 23, 42, 0.12))',
          }}
        >
          <defs>
            <linearGradient id="ropeBase" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#64748b" />
              <stop offset="50%" stopColor="#475569" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
            <radialGradient id="pinGrad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#93c5fd" />
              <stop offset="65%" stopColor="var(--accent-text)" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </radialGradient>
          </defs>

          {/* 4 Vertical Strings from Exact Rope Curve to Card Clips (center 2 hang lower) */}
          {[
            { x: 41, ropeY: 13, clipY: 38 },
            { x: 132, ropeY: 20, clipY: 50 },
            { x: 222, ropeY: 20, clipY: 50 },
            { x: 313, ropeY: 13, clipY: 38 },
          ].map((pt) => (
            <g key={pt.x}>
              <line
                x1={pt.x}
                y1={pt.ropeY}
                x2={pt.x}
                y2={pt.clipY}
                stroke="#64748b"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <line
                x1={pt.x - 0.5}
                y1={pt.ropeY + 2}
                x2={pt.x - 0.5}
                y2={pt.clipY - 2}
                stroke="#cbd5e1"
                strokeWidth="0.9"
                strokeDasharray="2 3"
              />
            </g>
          ))}

          {/* Main Catenary Rope (Base + Braided Strand Highlights) */}
          <path
            d="M 8 8 Q 177 32 346 8"
            fill="none"
            stroke="url(#ropeBase)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M 8 8 Q 177 32 346 8"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="2"
            strokeDasharray="4 4"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* Realistic Wrapped Rope Knots on the Main Rope */}
          {[
            { x: 41, y: 13 },
            { x: 132, y: 20 },
            { x: 222, y: 20 },
            { x: 313, y: 13 },
          ].map((k) => (
            <g key={k.x}>
              <ellipse cx={k.x} cy={k.y} rx="4.2" ry="3.2" fill="#334155" />
              <ellipse cx={k.x - 0.8} cy={k.y - 0.6} rx="2" ry="1.2" fill="#94a3b8" />
            </g>
          ))}

          {/* 3D Metallic Anchor Pins at Ends */}
          {[8, 346].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="8" r="6" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
              <circle cx={cx} cy="8" r="4" fill="url(#pinGrad)" />
            </g>
          ))}
        </svg>

        {/* 4 Identical Glossy Squircle Cards Tied to the Rope */}
        <div
          data-tour="quick-access"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 10,
            marginTop: -14,
          }}
        >
          {[
            { id: 'examination', label: 'Exam', icon: ClipboardList, drop: 0 },
            { id: 'timetable', label: 'Timetable', icon: CalendarDays, drop: 12 },
            { id: 'messages', label: 'Msg', icon: MessageCircle, drop: 12 },
            { id: 'profile', label: 'Profile', icon: User, drop: 0 },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                data-tour={item.id === 'profile' ? 'profile-card' : undefined}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  marginTop: item.drop,
                }}
              >
                {/* Metallic Blue Clasp / Hook */}
                <div
                  style={{
                    width: 14,
                    height: 8,
                    borderRadius: 4,
                    background: 'var(--rope-clasp-bg)',
                    border: '1.5px solid #ffffff',
                    boxShadow: '0 2px 5px rgba(15, 23, 42, 0.22)',
                    marginBottom: -4,
                    zIndex: 2,
                  }}
                />
                <button
                  type="button"
                  onClick={() => onNavigate?.(item.id)}
                  style={{
                    width: '100%',
                    height: 98,
                    background: 'var(--rope-card-bg)',
                    borderRadius: 22,
                    padding: '14px 6px 12px',
                    border: '1.5px solid var(--rope-card-border)',
                    boxShadow:
                      'inset 0 0 0 1.5px rgba(255, 255, 255, 0.7), 0 8px 20px rgba(15, 23, 42, 0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 7,
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Soft Blue Bottom-Right Wave */}
                  <svg
                    viewBox="0 0 80 32"
                    preserveAspectRatio="none"
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      width: '100%',
                      height: 24,
                      pointerEvents: 'none',
                    }}
                  >
                    <path
                      d="M0 32 Q 36 30 56 16 Q 68 8 80 8 L 80 32 Z"
                      fill="rgba(252, 165, 165, 0.5)"
                    />
                  </svg>

                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 12,
                      background: 'linear-gradient(145deg, #f3f8ff 0%, #dceaff 100%)',
                      color: 'var(--accent-text)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 3px 8px rgba(217, 35, 46, 0.08)',
                      position: 'relative',
                      zIndex: 1,
                    }}
                  >
                    <Icon size={18} strokeWidth={2.2} />
                  </div>
                  <span
                    className="font-display"
                    style={{
                      fontSize: 11.5,
                      fontWeight: 800,
                      color: '#0f172a',
                      position: 'relative',
                      zIndex: 1,
                    }}
                  >
                    {item.label}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* My Mentor Section */}
      <section>
        <div style={{ marginBottom: 10 }}>
          <h3 className="font-display" style={{ fontSize: 16.5, fontWeight: 800, color: 'var(--canvas-text)' }}>
            My Mentor
          </h3>
        </div>

        <div
          style={{
            background: '#0f172a',
            borderRadius: 20,
            padding: '15px 16px',
            border: '1px solid #1e293b',
            boxShadow: '0 10px 24px rgba(15, 23, 42, 0.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 13,
                background: 'rgba(59, 130, 246, 0.2)',
                color: '#f87171',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <GraduationCap size={21} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div
                className="font-display"
                style={{
                  fontSize: 14.5,
                  fontWeight: 700,
                  color: '#ffffff',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {STUDENT.mentor?.name || 'Faculty Mentor'}{' '}
                <span className="tabular" style={{ fontSize: 12, fontWeight: 500, color: '#94a3b8' }}>
                  ({STUDENT.mentor?.empId || 'CU'})
                </span>
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: '#94a3b8',
                  marginTop: 2,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {STUDENT.mentor?.email || 'mentor@cumail.in'}
              </div>
            </div>
          </div>

          <a
            href={`mailto:${STUDENT.mentor?.email || 'mentor@cumail.in'}`}
            aria-label="Email Mentor"
            style={{
              width: 36,
              height: 36,
              borderRadius: 11,
              background: 'var(--accent-text)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Mail size={16} />
          </a>
        </div>
      </section>
    </div>
  );
}
