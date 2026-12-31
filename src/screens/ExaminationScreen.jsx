import React, { useState } from 'react';
import {
  CalendarDays,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Clock,
} from 'lucide-react';
import { DATESHEET_EXAMS, STUDENT } from '../data/mockData';

export default function ExaminationScreen({ onRegisterSubBack }) {
  const [subView, setSubView] = useState('hub'); // hub | datesheet | result | marks | practical
  const [expandedCode, setExpandedCode] = useState('25CSH-232');

  React.useEffect(() => {
    if (!onRegisterSubBack) return;
    if (subView !== 'hub') {
      onRegisterSubBack(() => () => setSubView('hub'));
    } else {
      onRegisterSubBack(null);
    }
    return () => onRegisterSubBack(null);
  }, [subView, onRegisterSubBack]);

  const sections = [
    {
      id: 'datesheet',
      title: 'My Datesheet',
      sub: 'Your theory exam schedule',
      img: '/assets/exam-datesheet.jpg',
    },
    {
      id: 'result',
      title: 'Result (Regular)',
      sub: 'Your regular exam results & CGPA',
      img: '/assets/exam-result.jpg',
    },
    {
      id: 'marks',
      title: 'Marks View',
      sub: 'Your marks, session by session',
      img: '/assets/exam-marks.jpg',
    },
    {
      id: 'practical',
      title: 'Practical Datesheet',
      sub: 'Your practical & viva exam schedule',
      img: '/assets/exam-practical.jpg',
    },
  ];

  if (subView === 'datesheet' || subView === 'practical') {
    return (
      <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>

        {/* Summary Card */}
        <div
          style={{
            background: 'linear-gradient(135deg, #b91c1c 0%, #d9232e 100%)',
            borderRadius: 20,
            padding: 16,
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 10px 24px rgba(217, 35, 46, 0.22)',
          }}
        >
          <div>
            <div className="tabular" style={{ fontSize: 11.5, fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>
              UID: {STUDENT.uid}
            </div>
            <div className="font-display" style={{ fontSize: 18, fontWeight: 800, marginTop: 2 }}>
              {subView === 'practical' ? 'Practical Datesheet' : 'Final Datesheet'}
            </div>
          </div>
          <div
            style={{
              padding: '8px 14px',
              borderRadius: 14,
              background: 'rgba(255,255,255,0.16)',
              textAlign: 'center',
            }}
          >
            <div className="tabular font-display" style={{ fontSize: 18, fontWeight: 800 }}>
              {DATESHEET_EXAMS.length}
            </div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.85)' }}>Exams</div>
          </div>
        </div>

        {/* Exam Accordion Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {DATESHEET_EXAMS.map((exam) => {
            const isOpen = expandedCode === exam.code;
            return (
              <div
                key={exam.code}
                style={{
                  background: '#ffffff',
                  borderRadius: 26,
                  padding: '16px 18px',
                  border: '1px solid #f2e2e5',
                  boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
                }}
              >
                <div
                  onClick={() => setExpandedCode(isOpen ? null : exam.code)}
                  style={{
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
                    <div>
                      <div className="tabular" style={{ fontSize: 11, fontWeight: 700, color: '#d9232e' }}>
                        {exam.code}
                      </div>
                      <div className="font-display" style={{ fontSize: 14.5, fontWeight: 700, color: '#0f172a', marginTop: 2 }}>
                        {exam.name}
                      </div>
                    </div>
                    {isOpen ? <ChevronUp size={18} color="#64748b" /> : <ChevronDown size={18} color="#64748b" />}
                  </div>

                  {/* Highlighted Round Pills at Bottom-Right */}
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 12 }}>
                    <span
                      className="tabular"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        padding: '5px 11px',
                        borderRadius: 999,
                        background: '#fef2f2',
                        color: '#d9232e',
                        fontSize: 11.5,
                        fontWeight: 700,
                      }}
                    >
                      <CalendarDays size={12} /> {exam.date}
                    </span>
                    <span
                      className="tabular"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        padding: '5px 11px',
                        borderRadius: 999,
                        background: '#fef2f2',
                        color: '#d9232e',
                        fontSize: 11.5,
                        fontWeight: 700,
                      }}
                    >
                      <Clock size={12} /> {exam.time}
                    </span>
                  </div>
                </div>

                {isOpen && (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 8,
                      marginTop: 12,
                      paddingTop: 12,
                      borderTop: '1px solid #f8ecef',
                    }}
                  >
                    {[
                      { label: 'Exam Type', val: exam.type },
                      { label: 'Slot No', val: exam.slot },
                      { label: 'Venue', val: exam.venue },
                      { label: 'New Slot No', val: exam.newSlot },
                    ].map((m) => (
                      <div
                        key={m.label}
                        style={{
                          padding: '8px 10px',
                          borderRadius: 10,
                          background: '#f4f7fb',
                        }}
                      >
                        <div style={{ fontSize: 10.5, fontWeight: 600, color: '#64748b' }}>{m.label}</div>
                        <div className="tabular" style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', marginTop: 2 }}>
                          {m.val}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (subView === 'result' || subView === 'marks') {
    return (
      <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div
          style={{
            background: '#ffffff',
            borderRadius: 20,
            padding: 18,
            border: '1px solid #f2e2e5',
            boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
          }}
        >
          <div className="font-display" style={{ fontSize: 17, fontWeight: 800, color: '#0f172a' }}>
            {subView === 'result' ? 'Result (Regular) — Sem 3' : 'Session Marks — Sem 4'}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14 }}>
            <div style={{ padding: 14, borderRadius: 14, background: '#ecfdf5' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#16a34a' }}>CGPA</div>
              <div className="tabular font-display" style={{ fontSize: 24, fontWeight: 800, color: '#16a34a' }}>
                8.42
              </div>
            </div>
            <div style={{ padding: 14, borderRadius: 14, background: '#fef2f2' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#d9232e' }}>CREDITS</div>
              <div className="tabular font-display" style={{ fontSize: 24, fontWeight: 800, color: '#d9232e' }}>
                64
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '4px 18px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Editorial Header */}
      <div>
        <h2
          className="font-display"
          style={{
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
          }}
        >
          <span style={{ color: '#d9232e' }}>Exam</span>
          <span style={{ color: '#0f172a' }}>ination</span>
        </h2>
        <p style={{ fontSize: 12.5, color: '#475569', marginTop: 6, lineHeight: 1.4 }}>
          Your exam schedules, results and academic performance — all in one place.
        </p>
      </div>

      {/* Vertical Stack of Large Rounded Cards with 3D Icons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {sections.map((sec) => (
          <button
            key={sec.id}
            type="button"
            onClick={() => setSubView(sec.id)}
            style={{
              width: '100%',
              background: '#ffffff',
              borderRadius: 28,
              padding: '16px 18px',
              minHeight: 92,
              border: '1px solid #eed8dc',
              boxShadow: '0 8px 22px rgba(15, 23, 42, 0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              textAlign: 'left',
              cursor: 'pointer',
            }}
          >
            <img
              src={sec.img}
              alt={sec.title}
              style={{
                width: 60,
                height: 60,
                borderRadius: 18,
                objectFit: 'cover',
                flexShrink: 0,
              }}
            />

            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                className="font-display"
                style={{
                  fontSize: 16.5,
                  fontWeight: 800,
                  color: '#0f172a',
                  lineHeight: 1.2,
                }}
              >
                {sec.title}
              </div>
              <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>
                {sec.sub}
              </div>
            </div>

            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                background: '#fef2f2',
                color: '#d9232e',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <ChevronRight size={17} strokeWidth={2.4} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
