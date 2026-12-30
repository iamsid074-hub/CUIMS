import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Calendar,
  Award,
  FileSpreadsheet,
  FlaskConical,
  Calculator,
  Clock,
  MapPin,
} from 'lucide-react';
import { SUBJECTS_ATTENDANCE, DATESHEET_EXAMS, STUDENT } from '../data/mockData';

export default function AcademicsScreen({ initialSection = 'attendance' }) {
  const [section, setSection] = useState(initialSection);
  const [filter, setFilter] = useState('All');
  const [expandedSub, setExpandedSub] = useState('25CSH-290');
  const [attendNext, setAttendNext] = useState(3);
  const [missNext, setMissNext] = useState(0);

  const [examView, setExamView] = useState('hub'); // hub | datesheet | results
  const [openAllExams, setOpenAllExams] = useState(false);
  const [expandedExam, setExpandedExam] = useState('25CSH-232');

  const filteredSubjects = SUBJECTS_ATTENDANCE.filter((s) =>
    filter === 'All' ? true : s.status === filter
  );

  const totalAttended = SUBJECTS_ATTENDANCE.reduce((a, b) => a + b.attended, 0);
  const totalDelivered = SUBJECTS_ATTENDANCE.reduce((a, b) => a + b.total, 0);
  const overallPct = totalDelivered > 0 ? Math.round((totalAttended / totalDelivered) * 100) : 0;

  return (
    <div style={{ padding: '4px 18px 16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Top Segmented Switch */}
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
          { id: 'attendance', label: 'Attendance' },
          { id: 'exams', label: 'Examinations' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setSection(tab.id);
              setExamView('hub');
            }}
            style={{
              height: 36,
              borderRadius: 10,
              border: 'none',
              background: section === tab.id ? 'var(--brand)' : 'transparent',
              color: section === tab.id ? '#fff' : 'var(--text-secondary)',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {section === 'attendance' ? (
        <>
          {/* Overall Attendance Hero */}
          <div
            style={{
              background: 'var(--hero-bg)',
              borderRadius: 22,
              padding: 18,
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div
              style={{
                width: 78,
                height: 78,
                borderRadius: '50%',
                background: `conic-gradient(#4ade80 ${overallPct * 3.6}deg, rgba(255,255,255,0.14) 0deg)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: '50%',
                  background: '#151922',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span className="tabular font-display" style={{ fontSize: 18, fontWeight: 800 }}>
                  {overallPct}%
                </span>
                <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.65)' }}>OVERALL</span>
              </div>
            </div>

            <div style={{ flex: 1 }}>
              <div className="font-display" style={{ fontSize: 16, fontWeight: 700 }}>
                {STUDENT.fullName}
              </div>
              <div className="tabular" style={{ fontSize: 11.5, color: 'var(--hero-muted)', marginTop: 2 }}>
                {STUDENT.uid} • {STUDENT.semester}
              </div>
              <div style={{ display: 'flex', gap: 14, marginTop: 10, fontSize: 11.5 }}>
                <div>
                  <div className="tabular font-display" style={{ fontSize: 14, fontWeight: 700 }}>
                    {totalAttended}/{totalDelivered}
                  </div>
                  <div style={{ color: 'var(--hero-muted)', fontSize: 10.5 }}>Attended</div>
                </div>
                <div>
                  <div className="tabular font-display" style={{ fontSize: 14, fontWeight: 700, color: '#4ade80' }}>
                    3
                  </div>
                  <div style={{ color: 'var(--hero-muted)', fontSize: 10.5 }}>On track</div>
                </div>
                <div>
                  <div className="tabular font-display" style={{ fontSize: 14, fontWeight: 700, color: '#f87171' }}>
                    1
                  </div>
                  <div style={{ color: 'var(--hero-muted)', fontSize: 10.5 }}>Below 75%</div>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Chips */}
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
                    border: active ? '1px solid var(--brand)' : '1px solid var(--border)',
                    background: active ? 'var(--brand-soft)' : 'var(--surface)',
                    color: active ? 'var(--brand)' : 'var(--text-secondary)',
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

          {/* Subject Cards with Interactive Predictor */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {filteredSubjects.map((sub) => {
              const pct = sub.total > 0 ? Math.round((sub.attended / sub.total) * 100) : 0;
              const isExpanded = expandedSub === sub.code;
              const statusColor =
                sub.status === 'On track'
                  ? 'var(--emerald)'
                  : sub.status === 'Borderline'
                  ? 'var(--amber)'
                  : sub.status === 'Short'
                  ? 'var(--brand)'
                  : 'var(--text-muted)';
              const statusBg =
                sub.status === 'On track'
                  ? 'var(--emerald-soft)'
                  : sub.status === 'Borderline'
                  ? 'var(--amber-soft)'
                  : sub.status === 'Short'
                  ? 'var(--brand-soft)'
                  : 'var(--surface-elevated)';

              const predictedPct =
                sub.total + attendNext + missNext > 0
                  ? Math.round(((sub.attended + attendNext) / (sub.total + attendNext + missNext)) * 100)
                  : 0;

              return (
                <div key={sub.code} className="card" style={{ padding: 14 }}>
                  <div
                    onClick={() => setExpandedSub(isExpanded ? null : sub.code)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span className="tabular" style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)' }}>
                          {sub.code}
                        </span>
                        <span className="pill" style={{ background: statusBg, color: statusColor, fontSize: 10 }}>
                          {sub.status}
                        </span>
                      </div>
                      <div className="font-display" style={{ fontSize: 14.5, fontWeight: 700, marginTop: 3 }}>
                        {sub.name}
                      </div>
                      <div className="tabular" style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                        {sub.attended}/{sub.total} classes attended
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="tabular font-display" style={{ fontSize: 18, fontWeight: 800, color: statusColor }}>
                        {sub.total > 0 ? `${pct}%` : '—'}
                      </span>
                      {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </div>
                  </div>

                  {isExpanded && sub.total > 0 && (
                    <div
                      style={{
                        marginTop: 12,
                        paddingTop: 12,
                        borderTop: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: 10,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 12,
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 5,
                            color: 'var(--text-primary)',
                          }}
                        >
                          <Calculator size={14} color="var(--brand)" />
                          Attendance Predictor
                        </span>
                        <span
                          className="tabular pill"
                          style={{
                            background: predictedPct >= 75 ? 'var(--emerald-soft)' : 'var(--brand-soft)',
                            color: predictedPct >= 75 ? 'var(--emerald)' : 'var(--brand)',
                          }}
                        >
                          Projected: {predictedPct}%
                        </span>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                        <div
                          style={{
                            padding: 10,
                            borderRadius: 12,
                            background: 'var(--surface-elevated)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                          }}
                        >
                          <span style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>Attend</span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <button
                              onClick={() => setAttendNext((v) => Math.max(0, v - 1))}
                              style={{
                                width: 22,
                                height: 22,
                                borderRadius: 6,
                                border: '1px solid var(--border)',
                                background: 'var(--surface)',
                                color: 'var(--text-primary)',
                                cursor: 'pointer',
                              }}
                            >
                              -
                            </button>
                            <span className="tabular" style={{ fontSize: 13, fontWeight: 700 }}>
                              {attendNext}
                            </span>
                            <button
                              onClick={() => setAttendNext((v) => v + 1)}
                              style={{
                                width: 22,
                                height: 22,
                                borderRadius: 6,
                                border: '1px solid var(--border)',
                                background: 'var(--surface)',
                                color: 'var(--text-primary)',
                                cursor: 'pointer',
                              }}
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div
                          style={{
                            padding: 10,
                            borderRadius: 12,
                            background: 'var(--surface-elevated)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                          }}
                        >
                          <span style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>Miss</span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <button
                              onClick={() => setMissNext((v) => Math.max(0, v - 1))}
                              style={{
                                width: 22,
                                height: 22,
                                borderRadius: 6,
                                border: '1px solid var(--border)',
                                background: 'var(--surface)',
                                color: 'var(--text-primary)',
                                cursor: 'pointer',
                              }}
                            >
                              -
                            </button>
                            <span className="tabular" style={{ fontSize: 13, fontWeight: 700 }}>
                              {missNext}
                            </span>
                            <button
                              onClick={() => setMissNext((v) => v + 1)}
                              style={{
                                width: 22,
                                height: 22,
                                borderRadius: 6,
                                border: '1px solid var(--border)',
                                background: 'var(--surface)',
                                color: 'var(--text-primary)',
                                cursor: 'pointer',
                              }}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      ) : examView === 'hub' ? (
        <>
          <div
            style={{
              background: 'var(--hero-bg)',
              borderRadius: 22,
              padding: 18,
              color: '#fff',
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--hero-muted)' }}>WINTER TERM 2026</div>
            <h2 className="font-display" style={{ fontSize: 19, fontWeight: 700, marginTop: 3 }}>
              Datesheets, Results & Marks
            </h2>
            <p style={{ fontSize: 12.5, color: 'var(--hero-muted)', marginTop: 4 }}>
              Saved exam schedules remain available offline.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              {
                id: 'datesheet',
                title: 'My Datesheet',
                sub: '5 upcoming theory exams • Dec 2026',
                icon: Calendar,
                color: 'var(--sky)',
                bg: 'var(--sky-soft)',
              },
              {
                id: 'results',
                title: 'Result (Regular)',
                sub: 'View semester SGPA & CGPA summary',
                icon: Award,
                color: 'var(--emerald)',
                bg: 'var(--emerald-soft)',
              },
              {
                id: 'results',
                title: 'Marks View',
                sub: 'Session-by-session internal & MST marks',
                icon: FileSpreadsheet,
                color: 'var(--indigo)',
                bg: 'var(--indigo-soft)',
              },
              {
                id: 'datesheet',
                title: 'Practical Datesheet',
                sub: 'Lab & viva exam schedule',
                icon: FlaskConical,
                color: 'var(--amber)',
                bg: 'var(--amber-soft)',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.title}
                  onClick={() => setExamView(item.id)}
                  className="card"
                  style={{
                    padding: 14,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 13,
                      background: item.bg,
                      color: item.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="font-display" style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text-primary)' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>{item.sub}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      ) : examView === 'datesheet' ? (
        <>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <button
              onClick={() => setExamView('hub')}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--brand)',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              ← Back to Examinations
            </button>
            <button
              onClick={() => setOpenAllExams((v) => !v)}
              className="pill"
              style={{
                border: '1px solid var(--border)',
                background: 'var(--surface)',
                color: 'var(--text-primary)',
                cursor: 'pointer',
              }}
            >
              {openAllExams ? 'Collapse all' : 'Open all'}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {DATESHEET_EXAMS.map((exam) => {
              const isOpen = openAllExams || expandedExam === exam.code;
              return (
                <div key={exam.code} className="card" style={{ padding: 14 }}>
                  <div
                    onClick={() => setExpandedExam(isOpen ? null : exam.code)}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      gap: 10,
                      cursor: 'pointer',
                    }}
                  >
                    <div>
                      <div className="tabular" style={{ fontSize: 11, fontWeight: 600, color: 'var(--brand)' }}>
                        {exam.code}
                      </div>
                      <div className="font-display" style={{ fontSize: 14.5, fontWeight: 700, marginTop: 2 }}>
                        {exam.name}
                      </div>
                      <div style={{ display: 'flex', gap: 12, marginTop: 8, fontSize: 12, color: 'var(--text-secondary)' }}>
                        <span className="tabular" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Calendar size={12} /> {exam.date}
                        </span>
                        <span className="tabular" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Clock size={12} /> {exam.time}
                        </span>
                      </div>
                    </div>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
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
                        { label: 'Venue', val: exam.venue, icon: MapPin },
                        { label: 'New Slot', val: exam.newSlot },
                      ].map((m) => (
                        <div
                          key={m.label}
                          style={{
                            padding: '8px 10px',
                            borderRadius: 10,
                            background: 'var(--surface-elevated)',
                          }}
                        >
                          <div style={{ fontSize: 10.5, color: 'var(--text-muted)', fontWeight: 600 }}>
                            {m.label}
                          </div>
                          <div className="tabular" style={{ fontSize: 13, fontWeight: 600, marginTop: 2 }}>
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
        </>
      ) : (
        <div className="card" style={{ padding: 20 }}>
          <button
            onClick={() => setExamView('hub')}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--brand)',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              marginBottom: 14,
            }}
          >
            ← Back to Examinations
          </button>
          <div className="font-display" style={{ fontSize: 17, fontWeight: 700 }}>
            Semester 3 Result Summary
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 14 }}>
            <div style={{ flex: 1, padding: 14, borderRadius: 14, background: 'var(--emerald-soft)' }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--emerald)' }}>CGPA</div>
              <div className="tabular font-display" style={{ fontSize: 24, fontWeight: 800, color: 'var(--emerald)' }}>
                8.42
              </div>
            </div>
            <div style={{ flex: 1, padding: 14, borderRadius: 14, background: 'var(--indigo-soft)' }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--indigo)' }}>CREDITS</div>
              <div className="tabular font-display" style={{ fontSize: 24, fontWeight: 800, color: 'var(--indigo)' }}>
                64
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
