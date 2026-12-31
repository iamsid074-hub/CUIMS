import React from 'react';
import { useStudentData } from '../context/StudentDataContext';

export function DynamicIDCardContent() {
  const { student: STUDENT } = useStudentData();
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#ffffff',
        borderRadius: 28,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        color: '#0f172a',
        position: 'relative',
      }}
    >

      {/* Main Card Body */}
      <div style={{ padding: '16px 18px 10px' }}>
        {/* CU Logo */}
        <img
          src="/assets/cu-logo.png"
          alt="Chandigarh University"
          style={{
            height: 44,
            width: 'auto',
            margin: '0 auto',
            display: 'block',
          }}
        />

        <div
          className="tabular font-display"
          style={{
            textAlign: 'center',
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: '0.03em',
            color: '#0f172a',
            marginTop: 6,
          }}
        >
          UNIVERSITY ID <span style={{ color: '#d9232e' }}>{STUDENT.uid}</span>
        </div>

        {/* Student Photo / Avatar */}
        <div
          style={{
            width: 78,
            height: 86,
            margin: '10px auto 12px',
            borderRadius: 14,
            border: '2px solid #d9232e',
            background: 'linear-gradient(135deg, #fef2f2, #fee2e2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 24,
            fontWeight: 800,
            color: '#d9232e',
            boxShadow: '0 6px 16px rgba(217, 35, 46, 0.14)',
          }}
        >
          {STUDENT.initials || 'AD'}
        </div>

        {/* Details Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: 11.5 }}>
          {[
            { label: 'NAME', val: (STUDENT.fullName || 'ADMIN').toUpperCase() },
            { label: 'COURSE', val: STUDENT.program },
            { label: "FATHER'S NAME", val: (STUDENT.fatherName || 'ADMIN GUARDIAN').toUpperCase() },
            { label: "MOTHER'S NAME", val: (STUDENT.motherName || 'ADMIN GUARDIAN').toUpperCase() },
            { label: 'TYPE', val: 'Day-Scholar' },
            { label: 'STATUS', val: STUDENT.status || 'Active' },
          ].map((row) => (
            <div
              key={row.label}
              style={{
                display: 'grid',
                gridTemplateColumns: '104px 1fr',
                gap: 6,
                alignItems: 'baseline',
              }}
            >
              <span style={{ fontSize: 10, fontWeight: 700, color: '#64748b' }}>
                {row.label}
              </span>
              <span style={{ fontWeight: 700, color: '#0f172a', lineHeight: 1.25 }}>
                : {row.val}
              </span>
            </div>
          ))}
        </div>

        {/* Address */}
        <div style={{ marginTop: 8 }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: '#d9232e', letterSpacing: '0.03em' }}>
            ADDRESS
          </div>
          <div style={{ fontSize: 10.5, fontWeight: 600, color: '#334155', marginTop: 2, lineHeight: 1.35 }}>
            {STUDENT.address || 'CU Campus, Gharuan, Mohali, Punjab 140413'}
          </div>
        </div>

        {/* Crisp Barcode SVG */}
        <div style={{ marginTop: 10, display: 'flex', justifyContent: 'center' }}>
          <svg width="210" height="44" viewBox="0 0 210 44">
            {[
              2, 5, 11, 14, 19, 25, 29, 34, 40, 44, 50, 56, 61, 66, 72, 77, 83, 89, 93, 99,
              104, 110, 116, 120, 126, 132, 137, 143, 149, 154, 160, 165, 171, 177, 182, 188, 194, 200, 205,
            ].map((x, idx) => (
              <rect
                key={x}
                x={x}
                y={0}
                width={idx % 3 === 0 ? 3 : idx % 2 === 0 ? 2 : 1.5}
                height={44}
                fill="#0f172a"
              />
            ))}
          </svg>
        </div>
      </div>

      {/* Footer Identification Strip */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', fontSize: 9.5, fontWeight: 600 }}>
        <div
          style={{
            background: '#d9232e',
            color: '#ffffff',
            padding: '8px 10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            lineHeight: 1.25,
          }}
        >
          This Card is issued for identification purpose only.
        </div>
        <div
          style={{
            background: '#0f172a',
            color: '#ffffff',
            padding: '8px 8px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            fontSize: 9,
            lineHeight: 1.3,
          }}
        >
          <span>www.cuchd.in</span>
          <span className="tabular">1800-1212-888000</span>
        </div>
      </div>
    </div>
  );
}
