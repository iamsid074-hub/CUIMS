import React, { useState } from 'react';
import { useStudentData } from '../context/StudentDataContext';
import {
  BookOpen,
  FileText,
  Bus,
  Library,
  Briefcase,
  FileCheck2,
  ExternalLink,
  Mail,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ChevronDown,
  Sparkles,
  Download,
} from 'lucide-react';

const CARD_STYLE = {
  background: '#ffffff',
  borderRadius: 20,
  padding: 16,
  border: '1px solid var(--border-subtle)',
  boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
};

const HERO_STYLE = {
  background: 'var(--hero-bg)',
  borderRadius: 22,
  padding: 18,
  color: '#ffffff',
  boxShadow: 'var(--hero-shadow)',
};

/* 1. MY COURSES & LECTURE PLAN */
const COURSES_DATA = [
  {
    code: '25CSH-276',
    name: 'Operating System',
    section: '25BCY-101',
    type: 'Theory / Practical',
    credits: 4,
    faculty: 'Dr. R. Sharma',
    progress: 78,
    hasPdf: true,
    units: ['Process Management & CPU Scheduling', 'Synchronization & Deadlocks', 'Memory & Virtual Memory', 'File Systems & I/O'],
  },
  {
    code: '25CSH-282',
    name: 'Computer Networks',
    section: '25BCY-101',
    type: 'Theory / Practical',
    credits: 4,
    faculty: 'Prof. A. Verma',
    progress: 72,
    hasPdf: true,
    units: ['OSI & TCP/IP Layers', 'Data Link & MAC Protocols', 'Network Routing & IPv4/IPv6', 'Transport & Application Layer'],
  },
  {
    code: '25CSH-290',
    name: 'Fundamental of Cybersecurity',
    section: '25BCY-101',
    type: 'Theory',
    credits: 3,
    faculty: 'Dr. N. Kaur',
    progress: 65,
    hasPdf: true,
    units: ['CIA Triad & Threat Landscape', 'Cryptography Basics', 'Network Security & Firewalls', 'Web & App Vulnerabilities'],
  },
  {
    code: '25CST-265',
    name: 'Computer Architecture',
    section: '25BCY-101',
    type: 'Theory',
    credits: 3,
    faculty: 'Prof. S. Gupta',
    progress: 81,
    hasPdf: false,
    units: ['Digital Logic & Registers', 'Instruction Set & Pipelining', 'Cache & Memory Hierarchy', 'Parallel Processing'],
  },
];

export function CoursesScreen() {
  const { courses: liveCourses, student, isLive } = useStudentData();
  const [openCode, setOpenCode] = useState(null);
  const displayCourses = isLive
    ? liveCourses.map((c) => ({
        ...c,
        credits: null,
        faculty: null,
        progress: null,
        units: [],
      }))
    : COURSES_DATA;

  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={HERO_STYLE}>
        <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.85 }}>ACADEMICS • {(student.semester || 'CURRENT').toUpperCase()}</div>
        <div className="font-display" style={{ fontSize: 20, fontWeight: 800, marginTop: 4 }}>
          My Courses & Lecture Plan
        </div>
        <div style={{ fontSize: 12, opacity: 0.9, marginTop: 4 }}>
          {student.program} • {displayCourses.length} Active {displayCourses.length === 1 ? 'Course' : 'Courses'}
        </div>
      </div>

      {displayCourses.length === 0 ? (
        <div style={{ ...CARD_STYLE, textAlign: 'center', padding: 28 }}>
          <BookOpen size={26} color="var(--accent-text)" style={{ margin: '0 auto 8px' }} />
          <div className="font-display" style={{ fontSize: 15, fontWeight: 800, color: '#0f172a' }}>
            No Courses Loaded
          </div>
          <p style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>
            Your registered courses from CUIMS will appear here.
          </p>
        </div>
      ) : (
        displayCourses.map((course) => {
          const isOpen = openCode === course.code;
          return (
            <div key={course.code} style={{ ...CARD_STYLE, padding: 0, overflow: 'hidden' }}>
              <button
                type="button"
                onClick={() => setOpenCode(isOpen ? null : course.code)}
                style={{
                  width: '100%',
                  padding: 16,
                  background: 'transparent',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <span
                      style={{
                        fontSize: 10.5,
                        fontWeight: 800,
                        color: 'var(--accent-text)',
                        background: 'var(--accent-soft)',
                        padding: '3px 8px',
                        borderRadius: 999,
                      }}
                    >
                      {course.code}
                    </span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#475569' }}>
                      {course.section}
                    </span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: '#64748b' }}>
                      • {course.type}
                    </span>
                  </div>
                  <div className="font-display" style={{ fontSize: 15, fontWeight: 800, color: '#0f172a', marginTop: 6 }}>
                    {course.name}
                  </div>
                  {(course.faculty || course.progress !== null) && (
                    <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
                      {course.faculty} • Syllabus {course.progress}% covered
                    </div>
                  )}
                </div>
                <ChevronDown
                  size={18}
                  color="#64748b"
                  style={{
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.22s ease',
                    flexShrink: 0,
                  }}
                />
              </button>

              {isOpen && (
                <div style={{ padding: '0 16px 16px', borderTop: '1px solid var(--border-subtle)' }}>
                  {course.progress !== null && (
                    <div
                      style={{
                        height: 6,
                        borderRadius: 999,
                        background: '#f1f5f9',
                        overflow: 'hidden',
                        margin: '12px 0',
                      }}
                    >
                      <div
                        style={{
                          width: `${course.progress}%`,
                          height: '100%',
                          background: 'var(--btn-grad)',
                          borderRadius: 999,
                        }}
                      />
                    </div>
                  )}
                  {course.units.length > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
                      {course.units.map((unit, idx) => (
                        <div
                          key={unit}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                            fontSize: 12.5,
                            color: '#334155',
                            fontWeight: 600,
                          }}
                        >
                          <CheckCircle2 size={15} color={idx < 3 ? '#16a34a' : '#cbd5e1'} />
                          <span>
                            Unit {idx + 1}: {unit}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#64748b' }}>
                      Lecture Plan{course.credits ? ` (${course.credits} Credits)` : ''}
                    </span>
                    {course.hasPdf ? (
                      course.planHref ? (
                        <a
                          href={course.planHref}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                            padding: '5px 10px',
                            borderRadius: 999,
                            background: 'var(--accent-soft)',
                            color: 'var(--accent-text)',
                            fontSize: 11.5,
                            fontWeight: 700,
                            textDecoration: 'none',
                          }}
                        >
                          <Download size={13} /> Download PDF
                        </a>
                      ) : (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                            padding: '5px 10px',
                            borderRadius: 999,
                            background: 'var(--accent-soft)',
                            color: 'var(--accent-text)',
                            fontSize: 11.5,
                            fontWeight: 700,
                          }}
                        >
                          <Download size={13} /> Download PDF
                        </span>
                      )
                    ) : (
                      <span style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600 }}>
                        Not Uploaded Yet
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

/* 2. RESOURCE LIBRARY */
export function ResourceLibraryScreen() {
  const { isLive } = useStudentData();
  const [scope, setScope] = useState('My Resources');
  const [filter, setFilter] = useState('All');
  const items = isLive
    ? []
    : [
        { title: 'OS Unit 1-3 Lecture Notes', subject: '25CSH-276', type: 'Notes', size: '2.4 MB', scope: 'My Resources' },
        { title: 'Computer Networks Lab Manual', subject: '25CSH-282', type: 'Lab', size: '1.8 MB', scope: 'My Resources' },
        { title: 'Cybersecurity MST-1 Question Bank', subject: '25CSH-290', type: 'PYQ', size: '940 KB', scope: 'All Resources' },
        { title: 'Computer Architecture PPT Deck', subject: '25CST-265', type: 'Notes', size: '4.1 MB', scope: 'All Resources' },
      ];
  const visible = items.filter(
    (i) => (scope === 'All Resources' || i.scope === scope) && (filter === 'All' || i.type === filter)
  );

  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Real CUIMS Scope Tabs: My Resources / All Resources */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, background: '#ffffff', padding: 4, borderRadius: 14, border: '1px solid var(--border-subtle)' }}>
        {['My Resources', 'All Resources'].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setScope(s)}
            style={{
              padding: '8px 10px',
              borderRadius: 10,
              border: 'none',
              background: scope === s ? 'var(--accent-text)' : 'transparent',
              color: scope === s ? '#ffffff' : '#64748b',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {s}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 2 }}>
        {['All', 'Notes', 'Lab', 'PYQ'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            style={{
              padding: '7px 14px',
              borderRadius: 999,
              border: 'none',
              background: filter === tab ? 'var(--accent-text)' : '#ffffff',
              color: filter === tab ? '#ffffff' : '#475569',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(15, 23, 42, 0.05)',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {visible.map((res) => (
        <div
          key={res.title}
          style={{
            ...CARD_STYLE,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: 'var(--accent-soft)',
                color: 'var(--accent-text)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <FileText size={18} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div className="font-display" style={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a' }}>
                {res.title}
              </div>
              <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 2 }}>
                {res.subject} • {res.type} • {res.size}
              </div>
            </div>
          </div>
          <button
            type="button"
            style={{
              width: 36,
              height: 36,
              borderRadius: 11,
              border: 'none',
              background: 'var(--accent-soft)',
              color: 'var(--accent-text)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
            aria-label={`Download ${res.title}`}
          >
            <Download size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}

/* 3. TRANSPORT & E-MOBILITY */
export function TransportScreen() {
  const [buggieConsent, setBuggieConsent] = useState(true);

  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={HERO_STYLE}>
        <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.85 }}>TRANSPORT & E-MOBILITY • 2026-27</div>
        <div className="font-display" style={{ fontSize: 19, fontWeight: 800, marginTop: 4 }}>
          Campus Bus & E-Buggie
        </div>
        <div style={{ fontSize: 12, opacity: 0.9, marginTop: 4 }}>
          Route Status: Day-Scholar Self Commute
        </div>
      </div>

      {/* Real CUIMS E-Mobility Seat & Fee Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div style={CARD_STYLE}>
          <div style={{ fontSize: 10.5, fontWeight: 700, color: '#64748b' }}>HALF-YEARLY PLAN</div>
          <div className="tabular font-display" style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', marginTop: 3 }}>
            ₹2,500 <span style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>+ GST</span>
          </div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#16a34a', marginTop: 3 }}>Seats Available</div>
        </div>
        <div style={CARD_STYLE}>
          <div style={{ fontSize: 10.5, fontWeight: 700, color: '#64748b' }}>YEARLY PLAN</div>
          <div className="tabular font-display" style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', marginTop: 3 }}>
            ₹4,680 <span style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>+ GST</span>
          </div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#16a34a', marginTop: 3 }}>Seats Available</div>
        </div>
      </div>

      <div style={CARD_STYLE}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Bus size={20} color="var(--accent-text)" />
            <div>
              <div className="font-display" style={{ fontSize: 14, fontWeight: 700, color: '#0f172a' }}>
                E-Mobility (Buggie) Consent
              </div>
              <div style={{ fontSize: 11.5, color: '#64748b' }}>
                Campus Shuttle (Excl. Nek Chand / Zakir / North)
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setBuggieConsent((v) => !v)}
            style={{
              padding: '6px 12px',
              borderRadius: 999,
              border: 'none',
              background: buggieConsent ? '#dcfce7' : '#f1f5f9',
              color: buggieConsent ? '#15803d' : '#64748b',
              fontSize: 11.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {buggieConsent ? 'Yes' : 'No'}
          </button>
        </div>
      </div>

      <div style={CARD_STYLE}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b' }}>TRANSPORT DETAILS</div>
        <div className="font-display" style={{ fontSize: 14.5, fontWeight: 700, marginTop: 4, color: '#0f172a' }}>
          No Active University Bus Allocation
        </div>
        <p style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>
          Apply via Transport Consent when opting for Chandigarh / Mohali / Kharar routes.
        </p>
      </div>
    </div>
  );
}

/* 4. LIBRARY & E-LIBRARY */
export function LibraryScreen() {
  const [bookedSlot, setBookedSlot] = useState(null);
  const portals = ['IEEE Xplore', 'EBSCO Academic', 'J-Gate Science & Tech', 'Web of Science', 'CU E-Repository'];
  const slots = ['10:00 AM - 11:00 AM', '12:00 PM - 01:00 PM', '02:30 PM - 03:30 PM'];

  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={HERO_STYLE}>
        <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.85 }}>CENTRAL LIBRARY & E-LIBRARY</div>
        <div className="font-display" style={{ fontSize: 19, fontWeight: 800, marginTop: 4 }}>
          Research Portals & Room Booking
        </div>
      </div>

      <div style={CARD_STYLE}>
        <div className="font-display" style={{ fontSize: 14, fontWeight: 800, color: '#0f172a', marginBottom: 10 }}>
          Discussion Room Booking (Block B1)
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {slots.map((slot) => {
            const active = bookedSlot === slot;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => setBookedSlot(active ? null : slot)}
                style={{
                  padding: '10px 12px',
                  borderRadius: 12,
                  border: active ? '1.5px solid var(--accent-text)' : '1px solid #e2e8f0',
                  background: active ? 'var(--accent-soft)' : '#f8fafc',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12.5, fontWeight: 700, color: '#0f172a' }}>
                  <Clock size={14} color="var(--accent-text)" /> {slot}
                </span>
                <span style={{ fontSize: 11, fontWeight: 700, color: active ? 'var(--accent-text)' : '#16a34a' }}>
                  {active ? 'Booked' : 'Available'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={CARD_STYLE}>
        <div className="font-display" style={{ fontSize: 14, fontWeight: 800, color: '#0f172a', marginBottom: 10 }}>
          E-Library Databases
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {portals.map((p) => (
            <span
              key={p}
              style={{
                padding: '7px 11px',
                borderRadius: 999,
                background: 'var(--accent-soft)',
                color: 'var(--accent-dark)',
                fontSize: 11.5,
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <Library size={12} /> {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 5. DCPD & PLACEMENTS */
export function DCPDScreen() {
  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={HERO_STYLE}>
        <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.85 }}>DCPD • CAREER & PLACEMENTS</div>
        <div className="font-display" style={{ fontSize: 19, fontWeight: 800, marginTop: 4 }}>
          Evening CUCAT & Job Alerts
        </div>
      </div>

      {[
        { title: 'Evening CUCAT Mock Test #4', sub: 'Aptitude & Coding Practice • Open till Friday', tag: 'Mock Test' },
        { title: 'DCPD Competitive Exams & Career Path', sub: 'GATE, Cyber Security Certifications & Placement Prep', tag: 'Resources' },
        { title: 'Campus Job Alerts', sub: 'Pre-placement talks and internship drives for 2027 batch', tag: 'Placements' },
      ].map((item) => (
        <div key={item.title} style={CARD_STYLE}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 10.5, fontWeight: 800, color: 'var(--accent-text)', background: 'var(--accent-soft)', padding: '3px 9px', borderRadius: 999 }}>
              {item.tag}
            </span>
            <Briefcase size={15} color="#94a3b8" />
          </div>
          <div className="font-display" style={{ fontSize: 14.5, fontWeight: 800, color: '#0f172a', marginTop: 8 }}>
            {item.title}
          </div>
          <div style={{ fontSize: 12, color: '#64748b', marginTop: 3 }}>{item.sub}</div>
        </div>
      ))}
    </div>
  );
}

/* 6. APPLY FOR NOC / LOAN DOCUMENTS */
export function NocDocsScreen() {
  const [nocType, setNocType] = useState('Campus Placed');
  const [submitted, setSubmitted] = useState(null);
  const nocOptions = ['Campus Placed', 'Direct-Placement', 'Direct only Internship'];

  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={CARD_STYLE}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
          <div>
            <div className="font-display" style={{ fontSize: 15, fontWeight: 800, color: '#0f172a' }}>
              Apply for NOC
            </div>
            <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
              Select an Option for Applying NOC
            </div>
          </div>
          <FileCheck2 size={20} color="var(--accent-text)" style={{ flexShrink: 0 }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginTop: 12 }}>
          {nocOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setNocType(opt)}
              style={{
                padding: '9px 12px',
                borderRadius: 11,
                border: nocType === opt ? '1.5px solid var(--accent-text)' : '1px solid #e2e8f0',
                background: nocType === opt ? 'var(--accent-soft)' : '#f8fafc',
                color: nocType === opt ? 'var(--accent-dark)' : '#334155',
                fontSize: 12.5,
                fontWeight: 700,
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              {opt}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setSubmitted('noc')}
          style={{
            marginTop: 12,
            width: '100%',
            padding: '10px 14px',
            borderRadius: 12,
            border: 'none',
            background: submitted === 'noc' ? '#dcfce7' : 'var(--accent-text)',
            color: submitted === 'noc' ? '#15803d' : '#ffffff',
            fontSize: 12.5,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          {submitted === 'noc' ? `NOC Applied (${nocType}) ✓` : 'Apply NOC'}
        </button>
      </div>

      <div style={CARD_STYLE}>
        <div className="font-display" style={{ fontSize: 14.5, fontWeight: 800, color: '#0f172a' }}>
          Apply for Loan Documents
        </div>
        <div style={{ fontSize: 12, color: '#64748b', marginTop: 3 }}>
          Bonafide & Fee Structure letter for Education Loan
        </div>
        <button
          type="button"
          onClick={() => setSubmitted('loan')}
          style={{
            marginTop: 12,
            width: '100%',
            padding: '10px 14px',
            borderRadius: 12,
            border: 'none',
            background: submitted === 'loan' ? '#dcfce7' : 'var(--accent-text)',
            color: submitted === 'loan' ? '#15803d' : '#ffffff',
            fontSize: 12.5,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          {submitted === 'loan' ? 'Loan Document Requested ✓' : 'Apply Now'}
        </button>
      </div>
    </div>
  );
}

/* 7. QUICK PORTAL SCREENS (CU LMS, UNI EMAIL, FACILITATION) */
export function QuickPortalScreen({ mode }) {
  const { student } = useStudentData();
  if (mode === 'uni-email') {
    return (
      <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={HERO_STYLE}>
          <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.85 }}>MY UNIVERSITY EMAIL</div>
          <div className="font-display" style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>
            {String(student.uid || 'student').toLowerCase()}@cuchd.in
          </div>
          <div style={{ fontSize: 12, opacity: 0.9, marginTop: 4 }}>
            Microsoft 365 Student Mailbox • Active
          </div>
        </div>
        <div style={CARD_STYLE}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Mail size={18} color="var(--accent-text)" />
            <div style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>
              Use your CUIMS password for Outlook / Teams SSO login.
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'facilitation') {
    return (
      <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={HERO_STYLE}>
          <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.85 }}>STUDENT FACILITATION & SUPPORT</div>
          <div className="font-display" style={{ fontSize: 19, fontWeight: 800, marginTop: 4 }}>
            Anti-Ragging & Student Care
          </div>
        </div>
        <div style={CARD_STYLE}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <ShieldCheck size={18} color="var(--accent-text)" />
            <div className="font-display" style={{ fontSize: 14.5, fontWeight: 800, color: '#0f172a' }}>
              Zero-Tolerance Anti-Ragging Helpline
            </div>
          </div>
          <div style={{ fontSize: 12.5, color: '#475569', lineHeight: 1.5 }}>
            24×7 Toll-Free: <strong>1800 257 1800</strong>
            <br />
            Email: <strong>studentcare@cumail.in</strong>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={HERO_STYLE}>
        <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.85 }}>SINGLE SIGN-ON</div>
        <div className="font-display" style={{ fontSize: 19, fontWeight: 800, marginTop: 4 }}>
          CU LMS (Blackboard / Moodle)
        </div>
        <div style={{ fontSize: 12, opacity: 0.9, marginTop: 4 }}>
          Assignments, Quizzes & Recorded Lectures
        </div>
      </div>
      <div style={CARD_STYLE}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Sparkles size={18} color="var(--accent-text)" />
            <span className="font-display" style={{ fontSize: 14, fontWeight: 700, color: '#0f172a' }}>
              Open CU LMS Portal
            </span>
          </div>
          <ExternalLink size={16} color="var(--accent-text)" />
        </div>
      </div>
    </div>
  );
}
