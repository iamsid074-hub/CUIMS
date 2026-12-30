import React from 'react';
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
} from 'lucide-react';
import { STUDENT } from '../data/mockData';

const MENU_GROUPS = [
  {
    title: 'Academics',
    items: [
      { id: 'examination', label: 'Examination', sub: 'Datesheet, Result Regular, Marks View & Practical', icon: GraduationCap },
      { id: 'attendance', label: 'Attendance', sub: 'Current Semester, Date-wise & Today', icon: Clock },
      { id: 'timetable', label: 'Time Table', sub: 'Day-wise Time Table, Schedule & Classes', icon: CalendarDays },
      { id: 'leave', label: 'Student Leave Application', sub: 'Duty Leave & Medical Leave', icon: CalendarCheck },
    ],
  },
  {
    title: 'Campus & Finance',
    items: [
      { id: 'hostel', label: 'Hostel', sub: 'Hostel Status, Seater, Hostel Name & Room No', icon: Building2 },
      { id: 'accounts', label: 'Accounts', sub: 'Fee Status, Pending & Other Dues', icon: CreditCard },
      { id: 'events', label: 'Events', sub: 'Event Name, Date, Coordinator & Venue', icon: Calendar },
      { id: 'announcements', label: 'Announcements', sub: 'Academics, Accounts, Admission & Events', icon: Megaphone },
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
  return (
    <div style={{ padding: '6px 18px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Compact Student Header Strip */}
      <div
        style={{
          background: 'linear-gradient(135deg, #094ec0 0%, #0b63e5 100%)',
          borderRadius: 20,
          padding: '15px 16px',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 10px 24px rgba(11, 99, 229, 0.22)',
        }}
      >
        <div>
          <div className="font-display" style={{ fontSize: 17, fontWeight: 800 }}>
            {STUDENT.fullName}
          </div>
          <div className="tabular" style={{ fontSize: 12, color: 'rgba(255,255,255,0.85)', marginTop: 2 }}>
            {STUDENT.uid} • {STUDENT.semester}
          </div>
        </div>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            padding: '4px 10px',
            borderRadius: 999,
            background: 'rgba(255,255,255,0.18)',
          }}
        >
          CUIMS
        </span>
      </div>

      {/* Grouped Options */}
      {MENU_GROUPS.map((group) => (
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
              border: '1px solid #e4ecf7',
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
                    borderBottom: idx < group.items.length - 1 ? '1px solid #eff4fb' : 'none',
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
                      background: '#eef4ff',
                      color: '#0b63e5',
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
