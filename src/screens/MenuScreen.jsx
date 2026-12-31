import React, { useState } from 'react';
import {
  GraduationCap,
  Building2,
  CreditCard,
  Clock,
  CalendarDays,
  Calendar,
  Megaphone,
  Headphones,
  MessageCircleQuestion,
  CalendarCheck,
  MessageSquarePlus,
  Settings,
  LogOut,
  ChevronRight,
  BookOpen,
  FileText,
  Bus,
  Library,
  Briefcase,
  Sparkles,
  Mail,
  FileCheck2,
  ShieldCheck,
  Search,
} from 'lucide-react';

const MENU_GROUPS = [
  {
    title: 'Academics',
    items: [
      { id: 'examination', label: 'Examination', sub: 'Datesheet, Result Regular, Marks View & Practical', icon: GraduationCap },
      { id: 'attendance', label: 'Attendance', sub: 'Current Semester, Date-wise & Today', icon: Clock },
      { id: 'timetable', label: 'Time Table', sub: 'Day-wise Time Table, Schedule & Classes', icon: CalendarDays },
      { id: 'courses', label: 'My Courses & Lecture Plan', sub: 'Syllabus progress, units & faculty', icon: BookOpen },
      { id: 'resources', label: 'Resource Library', sub: 'Notes, Lab Manuals & Question Banks', icon: FileText },
      { id: 'leave', label: 'Student Leave Application', sub: 'Duty Leave & Medical Leave', icon: CalendarCheck },
    ],
  },
  {
    title: 'Campus & Career',
    items: [
      { id: 'hostel', label: 'Hostel', sub: 'Hostel Status, Seater, Hostel Name & Room No', icon: Building2 },
      { id: 'transport', label: 'Transport & E-Mobility', sub: 'Bus Pass & Student Buggie Consent', icon: Bus },
      { id: 'accounts', label: 'Accounts', sub: 'Fee Status, Receipts & Pending Dues', icon: CreditCard },
      { id: 'library', label: 'Library & E-Library', sub: 'Discussion Room Booking, IEEE & EBSCO', icon: Library },
      { id: 'dcpd', label: 'DCPD & Placements', sub: 'CUCAT Mock Tests, Career & Job Alerts', icon: Briefcase },
      { id: 'events', label: 'Events', sub: 'Event Name, Date, Coordinator & Venue', icon: Calendar },
      { id: 'announcements', label: 'Announcements', sub: 'Academics, Accounts, Admission & Events', icon: Megaphone },
    ],
  },
  {
    title: 'Quick Links & Docs',
    items: [
      { id: 'lms', label: 'CU LMS (SSO)', sub: 'Assignments, Quizzes & Recorded Lectures', icon: Sparkles },
      { id: 'uni-email', label: 'My University Email', sub: 'Microsoft 365 Student Mailbox (@cuchd.in)', icon: Mail },
      { id: 'noc-docs', label: 'Apply NOC / Loan Docs', sub: 'General NOC, Internship NOC & Bonafide', icon: FileCheck2 },
      { id: 'facilitation', label: 'Anti-Ragging & Facilitation', sub: '24×7 Helpline & Student Care Center', icon: ShieldCheck },
    ],
  },
  {
    title: 'Support & App',
    items: [
      { id: 'srms', label: 'SRMS', sub: 'Student Relation Management System', icon: Headphones },
      { id: 'queries', label: 'My Questions and Queries', sub: 'View tickets & replies', icon: MessageCircleQuestion },
      { id: 'feedback', label: 'Mobile App Feedback', sub: 'Bugs and Suggestions', icon: MessageSquarePlus },
      { id: 'settings', label: 'Settings', sub: 'Change Password, Internet Password & Privacy Policy', icon: Settings },
    ],
  },
];

export default function MenuScreen({ onNavigate, onLogout }) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const filteredGroups = q
    ? MENU_GROUPS.map((g) => ({
        ...g,
        items: g.items.filter(
          (item) =>
            item.label.toLowerCase().includes(q) ||
            item.sub.toLowerCase().includes(q)
        ),
      })).filter((g) => g.items.length > 0)
    : MENU_GROUPS;

  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Clean Chandigarh University Logo Header */}
      <div
        style={{
          padding: '6px 0 2px',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <img
          src="/assets/cu-logo.png"
          alt="Chandigarh University"
          style={{
            height: 58,
            width: 'auto',
            display: 'block',
            borderRadius: 12,
            boxShadow: '0 6px 18px rgba(15, 23, 42, 0.08)',
          }}
        />
      </div>

      {/* Search Page Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          background: '#ffffff',
          borderRadius: 14,
          padding: '10px 13px',
          border: '1px solid #f2e2e5',
          boxShadow: '0 2px 10px rgba(15, 23, 42, 0.03)',
        }}
      >
        <Search size={16} color="#94a3b8" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search CUIMS pages (e.g. courses, library, NOC)..."
          style={{
            border: 'none',
            outline: 'none',
            background: 'transparent',
            fontSize: 13,
            color: '#0f172a',
            width: '100%',
            fontWeight: 500,
          }}
        />
      </div>

      {/* Grouped Options */}
      {filteredGroups.map((group) => (
        <section key={group.title}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: '#64748b',
              marginBottom: 8,
              paddingLeft: 4,
            }}
          >
            {group.title}
          </div>

          <div
            style={{
              background: '#ffffff',
              borderRadius: 18,
              border: '1px solid #f2e2e5',
              boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
              overflow: 'hidden',
            }}
          >
            {group.items.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate?.(item.id)}
                  style={{
                    width: '100%',
                    padding: '13px 14px',
                    background: 'transparent',
                    border: 'none',
                    borderBottom: idx < group.items.length - 1 ? '1px solid #f8ecef' : 'none',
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
                      background: '#fef2f2',
                      color: '#d9232e',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={18} strokeWidth={1.9} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      className="font-display"
                      style={{ fontSize: 14, fontWeight: 700, color: '#0f172a' }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontSize: 11.5,
                        color: '#64748b',
                        marginTop: 1,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {item.sub}
                    </div>
                  </div>
                  <ChevronRight size={16} color="#94a3b8" />
                </button>
              );
            })}
          </div>
        </section>
      ))}

      {/* Apple-Style Red Rounded Rect Logout Button */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button
          type="button"
          onClick={() => onLogout?.()}
          style={{
            width: '100%',
            height: 50,
            borderRadius: 999,
            border: '1px solid rgba(255, 255, 255, 0.14)',
            background: 'linear-gradient(180deg, #c81e1e 0%, #991b1b 100%)',
            color: '#ffffff',
            fontSize: 15,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            cursor: 'pointer',
            boxShadow:
              '0 10px 28px rgba(185, 28, 28, 0.42), 0 4px 12px rgba(153, 27, 27, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.22)',
          }}
        >
          <LogOut size={18} strokeWidth={2.2} />
          Logout
        </button>

        <div
          className="tabular"
          style={{
            textAlign: 'center',
            fontSize: 11.5,
            fontWeight: 600,
            color: '#94a3b8',
          }}
        >
          Version 5.1
        </div>
      </div>
    </div>
  );
}
