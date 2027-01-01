import React, { useState } from 'react';
import {
  CalendarDays,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Clock,
  HelpCircle,
  Award,
} from 'lucide-react';
import { useStudentData } from '../context/StudentDataContext';

export default function ExaminationScreen({ onRegisterSubBack }) {
  const {
    datesheet: DATESHEET_EXAMS,
    practicalDatesheet,
    results,
    student: STUDENT,
    isLive,
  } = useStudentData();
  const [subView, setSubView] = useState('hub'); // hub | datesheet | result | marks | practical | query | amcat
  const [expandedCode, setExpandedCode] = useState('25CSH-232');
  const [marksSession, setMarksSession] = useState('CurrentSession-26272');
  const [queryMode, setQueryMode] = useState('New Query');
  const [queryType, setQueryType] = useState('Result');
  const [querySem, setQuerySem] = useState('Semester 4');
  const [querySubmitted, setQuerySubmitted] = useState(false);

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
    const activeExams = subView === 'practical' && isLive ? practicalDatesheet : DATESHEET_EXAMS;
    return (
      <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>

        {/* Summary Card */}
        <div
          style={{
            background: 'var(--hero-bg)',
            borderRadius: 20,
            padding: 16,
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: 'var(--btn-shadow)',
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
              {activeExams.length}
            </div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.85)' }}>Exams</div>
          </div>
        </div>

        {/* Exam Accordion Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {activeExams.length === 0 ? (
            <div style={{ background: '#ffffff', borderRadius: 24, padding: 28, textAlign: 'center', border: '1px solid var(--border-subtle)' }}>
              <div className="font-display" style={{ fontSize: 15, fontWeight: 800, color: '#0f172a' }}>
                No Record Found
              </div>
              <p style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>
                No {subView === 'practical' ? 'practical' : 'theory'} datesheet published for your ID yet.
              </p>
            </div>
          ) : (
            activeExams.map((exam) => {
            const isOpen = expandedCode === exam.code;
            return (
              <div
                key={exam.code}
                style={{
                  background: '#ffffff',
                  borderRadius: 26,
                  padding: '16px 18px',
                  border: '1px solid var(--border-subtle)',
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
                      <div className="tabular" style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-text)' }}>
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
                        background: 'var(--accent-soft)',
                        color: 'var(--accent-text)',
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
                        background: 'var(--accent-soft)',
                        color: 'var(--accent-text)',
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
                      borderTop: '1px solid var(--border-subtle)',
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
          })
          )}
        </div>
      </div>
    );
  }

  if (subView === 'query') {
    return (
      <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, background: '#fff', padding: 4, borderRadius: 14, border: '1px solid var(--border-subtle)' }}>
          {['New Query', 'Query Status', 'Query History'].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setQueryMode(m)}
              style={{
                padding: '8px 6px',
                borderRadius: 10,
                border: 'none',
                background: queryMode === m ? 'var(--accent-text)' : 'transparent',
                color: queryMode === m ? '#fff' : '#64748b',
                fontSize: 11.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {m}
            </button>
          ))}
        </div>

        {queryMode === 'New Query' ? (
          <div style={{ background: '#ffffff', borderRadius: 20, padding: 16, border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: '#475569', marginBottom: 6 }}>Query Type</div>
              <select
                value={queryType}
                onChange={(e) => setQueryType(e.target.value)}
                style={{ width: '100%', padding: '10px 12px', borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 13, fontWeight: 600, color: '#0f172a', background: '#f8fafc' }}
              >
                {['Result', 'DateSheet', 'DMC', 'Degree', 'Final/MST Exams', 'Other'].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: '#475569', marginBottom: 6 }}>Semester</div>
              <select
                value={querySem}
                onChange={(e) => setQuerySem(e.target.value)}
                style={{ width: '100%', padding: '10px 12px', borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 13, fontWeight: 600, color: '#0f172a', background: '#f8fafc' }}
              >
                {['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4'].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <textarea
              rows={3}
              placeholder="Describe your exam query..."
              style={{ width: '100%', padding: 12, borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 13, outline: 'none', resize: 'none' }}
            />
            <button
              type="button"
              onClick={() => setQuerySubmitted(true)}
              style={{
                width: '100%',
                padding: '11px 14px',
                borderRadius: 12,
                border: 'none',
                background: querySubmitted ? '#dcfce7' : 'var(--accent-text)',
                color: querySubmitted ? '#15803d' : '#fff',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {querySubmitted ? 'Exam Query Submitted ✓' : 'Submit Query'}
            </button>
          </div>
        ) : (
          <div style={{ background: '#ffffff', borderRadius: 20, padding: 24, textAlign: 'center', border: '1px solid var(--border-subtle)' }}>
            <div className="font-display" style={{ fontSize: 15, fontWeight: 800, color: '#0f172a' }}>
              No {queryMode} Records
            </div>
            <p style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>
              Your examination queries will appear here once submitted.
            </p>
          </div>
        )}
      </div>
    );
  }

  if (subView === 'amcat') {
    const amcatRows = isLive
      ? []
      : [
          { label: 'Logical Ability', score: '78%ile' },
          { label: 'Quantitative Aptitude', score: '74%ile' },
          { label: 'Automata / Coding', score: '82%ile' },
        ];
    return (
      <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ background: 'var(--hero-bg)', borderRadius: 22, padding: 18, color: '#fff' }}>
          <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.85 }}>EMPLOYABILITY ASSESSMENT</div>
          <div className="font-display" style={{ fontSize: 19, fontWeight: 800, marginTop: 4 }}>AMCAT & Technical Result</div>
        </div>
        {amcatRows.length === 0 ? (
          <div style={{ background: '#fff', borderRadius: 20, padding: 24, textAlign: 'center', border: '1px solid var(--border-subtle)' }}>
            <div className="font-display" style={{ fontSize: 14.5, fontWeight: 800, color: '#0f172a' }}>No AMCAT Records Found</div>
            <p style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>AMCAT scores appear here once published on CUIMS.</p>
          </div>
        ) : (
          amcatRows.map((r) => (
            <div key={r.label} style={{ background: '#fff', borderRadius: 16, padding: '14px 16px', border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a' }}>{r.label}</span>
              <span className="tabular font-display" style={{ fontSize: 14, fontWeight: 800, color: 'var(--accent-text)' }}>{r.score}</span>
            </div>
          ))
        )}
      </div>
    );
  }

  if (subView === 'result' || subView === 'marks') {
    const cgpaDisplay = isLive ? (results?.cgpa || '—') : '8.42';
    const subjectsCount = isLive ? (results?.subjects?.length || 0) : 64;
    return (
      <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {subView === 'marks' && (
          <div style={{ background: '#ffffff', borderRadius: 16, padding: '10px 14px', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#64748b' }}>Academic Session</span>
            <select
              value={marksSession}
              onChange={(e) => setMarksSession(e.target.value)}
              style={{ border: 'none', background: 'var(--accent-soft)', color: 'var(--accent-dark)', fontWeight: 700, fontSize: 12, padding: '6px 10px', borderRadius: 999, outline: 'none' }}
            >
              <option value="CurrentSession-26272">CurrentSession (26272)</option>
              <option value="PreviousSession-26271">PreviousSession (26271)</option>
              <option value="WinterSession-26274">WinterSession (26274)</option>
            </select>
          </div>
        )}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 20,
            padding: 18,
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
          }}
        >
          <div className="font-display" style={{ fontSize: 17, fontWeight: 800, color: '#0f172a' }}>
            {subView === 'result' ? `Result (Regular) — ${STUDENT.semester}` : `Session Marks (${marksSession})`}
          </div>
          {subView === 'marks' && isLive ? (
            <p style={{ fontSize: 12.5, color: '#64748b', marginTop: 8 }}>
              No internal/MST marks uploaded for {marksSession} yet.
            </p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14 }}>
              <div style={{ padding: 14, borderRadius: 14, background: '#ecfdf5' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#16a34a' }}>CGPA</div>
                <div className="tabular font-display" style={{ fontSize: 24, fontWeight: 800, color: '#16a34a' }}>
                  {cgpaDisplay}
                </div>
              </div>
              <div style={{ padding: 14, borderRadius: 14, background: 'var(--accent-soft)' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-text)' }}>
                  {isLive ? 'SUBJECTS' : 'CREDITS'}
                </div>
                <div className="tabular font-display" style={{ fontSize: 24, fontWeight: 800, color: 'var(--accent-text)' }}>
                  {subjectsCount}
                </div>
              </div>
            </div>
          )}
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
          <span style={{ color: 'var(--accent-text)' }}>Exam</span>
          <span style={{ color: 'var(--canvas-text)' }}>ination</span>
        </h2>
        <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 6, lineHeight: 1.4 }}>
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
              border: '1px solid var(--border-subtle)',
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
                background: 'var(--accent-soft)',
                color: 'var(--accent-text)',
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

      {/* Real CUIMS Exam Extras: Raise Exam Query & AMCAT Result */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <button
          type="button"
          onClick={() => setSubView('query')}
          style={{
            background: '#ffffff',
            borderRadius: 20,
            padding: '13px 14px',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          <HelpCircle size={18} color="var(--accent-text)" />
          <div>
            <div className="font-display" style={{ fontSize: 13, fontWeight: 800, color: '#0f172a' }}>Raise Query</div>
            <div style={{ fontSize: 10.5, color: '#64748b' }}>Result / DMC / DateSheet</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setSubView('amcat')}
          style={{
            background: '#ffffff',
            borderRadius: 20,
            padding: '13px 14px',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          <Award size={18} color="var(--accent-text)" />
          <div>
            <div className="font-display" style={{ fontSize: 13, fontWeight: 800, color: '#0f172a' }}>AMCAT Result</div>
            <div style={{ fontSize: 10.5, color: '#64748b' }}>Technical & Aptitude</div>
          </div>
        </button>
      </div>
    </div>
  );
}
