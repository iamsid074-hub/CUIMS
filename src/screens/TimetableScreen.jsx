import React, { useState } from 'react';
import { Clock, MapPin, User } from 'lucide-react';
import { TODAY_CLASSES } from '../data/mockData';

const DAYS = [
  { day: 'MON', date: '28' },
  { day: 'TUE', date: '29' },
  { day: 'WED', date: '30', today: true },
  { day: 'THU', date: '31' },
  { day: 'FRI', date: '1' },
  { day: 'SAT', date: '2' },
  { day: 'SUN', date: '3' },
];

export default function TimetableScreen() {
  const [selectedDay, setSelectedDay] = useState('30');
  const [viewMode, setViewMode] = useState('day');

  const classesForDay = selectedDay === '2' || selectedDay === '3' ? [] : TODAY_CLASSES;

  return (
    <div style={{ padding: '4px 18px 16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Header Card with Week Strip */}
      <div
        style={{
          background: 'var(--hero-bg)',
          borderRadius: 22,
          padding: 16,
          color: '#fff',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--hero-muted)' }}>30 DECEMBER 2026</div>
            <div className="font-display" style={{ fontSize: 19, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
              Wednesday
              <span
                className="pill"
                style={{ background: 'rgba(22,163,74,0.22)', color: '#4ade80', fontSize: 10 }}
              >
                TODAY
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              background: 'rgba(255,255,255,0.1)',
              padding: 3,
              borderRadius: 10,
            }}
          >
            {['day', 'list'].map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                style={{
                  padding: '5px 11px',
                  borderRadius: 8,
                  border: 'none',
                  background: viewMode === mode ? '#fff' : 'transparent',
                  color: viewMode === mode ? '#0f172a' : 'rgba(255,255,255,0.75)',
                  fontSize: 11.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                }}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* 7-day strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
          {DAYS.map((d) => {
            const active = selectedDay === d.date;
            return (
              <button
                key={d.date}
                onClick={() => setSelectedDay(d.date)}
                style={{
                  padding: '8px 0',
                  borderRadius: 14,
                  border: 'none',
                  background: active ? '#fff' : 'transparent',
                  color: active ? '#0f172a' : 'rgba(255,255,255,0.78)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <span style={{ fontSize: 10, fontWeight: 600, opacity: active ? 0.7 : 0.75 }}>{d.day}</span>
                <span className="tabular font-display" style={{ fontSize: 14.5, fontWeight: 700 }}>
                  {d.date}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
          {classesForDay.length} {classesForDay.length === 1 ? 'class' : 'classes'} scheduled
        </span>
        <div style={{ display: 'flex', gap: 10, fontSize: 11.5, color: 'var(--text-muted)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--indigo)' }} />
            Lecture
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--amber)' }} />
            Practical
          </span>
        </div>
      </div>

      {classesForDay.length === 0 ? (
        <div className="card" style={{ padding: 32, textAlign: 'center', color: 'var(--text-secondary)' }}>
          <div className="font-display" style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>
            No Classes Scheduled
          </div>
          <p style={{ fontSize: 12.5, marginTop: 4 }}>Enjoy your weekend break.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {classesForDay.map((cls) => {
            const isLecture = cls.type === 'Lecture';
            const accent = isLecture ? 'var(--indigo)' : 'var(--amber)';
            const soft = isLecture ? 'var(--indigo-soft)' : 'var(--amber-soft)';
            return (
              <div
                key={cls.id}
                className="card"
                style={{
                  padding: 14,
                  display: 'flex',
                  gap: 12,
                  borderLeft: `3.5px solid ${accent}`,
                }}
              >
                {viewMode === 'day' && (
                  <div
                    className="tabular"
                    style={{
                      width: 64,
                      flexShrink: 0,
                      fontSize: 11.5,
                      fontWeight: 600,
                      color: 'var(--text-secondary)',
                      borderRight: '1px solid var(--border-subtle)',
                      paddingRight: 10,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                    }}
                  >
                    <span>{cls.time.split(' – ')[0]}</span>
                    <span style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 2 }}>
                      {cls.time.split(' – ')[1]}
                    </span>
                  </div>
                )}

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <div className="font-display" style={{ fontSize: 14.5, fontWeight: 700 }}>
                      {cls.subject}
                    </div>
                    <span className="pill" style={{ background: soft, color: accent, fontSize: 10.5 }}>
                      {cls.type}
                    </span>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '6px 12px',
                      marginTop: 8,
                      fontSize: 12,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {viewMode === 'list' && (
                      <span className="tabular" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Clock size={12} /> {cls.time}
                      </span>
                    )}
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <MapPin size={12} /> {cls.room}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <User size={12} /> {cls.faculty}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
