import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { ArrowDown, CreditCard } from 'lucide-react';

const STEPS = [
  {
    id: 'dynamic-island',
    target: '[data-tour="dynamic-island"]',
    title: 'Pull Down for University ID',
    desc: 'Drag the Dynamic Island down past half-screen anytime to stretch out your Virtual ID Card.',
    placement: 'below',
    radius: 999,
    pad: 6,
    hint: 'drag',
  },
  {
    id: 'quick-access',
    target: '[data-tour="quick-access"]',
    title: 'Quick Access Shortcuts',
    desc: 'Jump straight into Exam, Timetable, Messages, or Profile from these hanging cards.',
    placement: 'above',
    radius: 24,
    pad: 8,
  },
  {
    id: 'library-card',
    target: '[data-tour="profile-card"]',
    title: 'Scan-Ready Library Card',
    desc: 'Open Profile & tap the red Dynamic Island at the top to launch your rotated Library Card barcode.',
    placement: 'above',
    radius: 22,
    pad: 6,
    hint: 'library',
  },
  {
    id: 'menu-nav',
    target: '[data-tour="menu-nav"]',
    title: 'All CUIMS Services in Menu',
    desc: 'Tap Menu (or slide the navbar pill) for Courses, Library, Transport, DCPD, Hostel & Accounts.',
    placement: 'above',
    radius: 26,
    pad: 6,
  },
];

export default function OnboardingTutorial({ open, onClose }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [rect, setRect] = useState(null);

  const step = STEPS[stepIdx];

  const measureTarget = useCallback(() => {
    if (!open || !step) return;
    const el = document.querySelector(step.target);
    if (!el) {
      setRect(null);
      return;
    }
    const r = el.getBoundingClientRect();
    setRect({
      top: r.top - step.pad,
      left: r.left - step.pad,
      width: r.width + step.pad * 2,
      height: r.height + step.pad * 2,
    });
  }, [open, step]);

  useEffect(() => {
    if (!open) {
      setStepIdx(0);
      return;
    }
    const el = document.querySelector(step.target);
    if (el && step.id !== 'dynamic-island' && step.id !== 'menu-nav') {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    const t1 = setTimeout(measureTarget, 80);
    const t2 = setTimeout(measureTarget, 360);
    window.addEventListener('resize', measureTarget);
    window.addEventListener('scroll', measureTarget, { passive: true });
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('resize', measureTarget);
      window.removeEventListener('scroll', measureTarget);
    };
  }, [open, step, measureTarget]);

  if (!open || typeof document === 'undefined') return null;

  const isLast = stepIdx === STEPS.length - 1;
  const vh = window.innerHeight;
  const vw = window.innerWidth;

  // Position tooltip cleanly above or below spotlight without overflowing viewport
  let tooltipTop = vh * 0.34;
  if (rect) {
    if (step.placement === 'below') {
      tooltipTop = Math.min(vh - 230, rect.top + rect.height + 18);
    } else {
      tooltipTop = Math.max(24, rect.top - 208);
    }
  }

  return createPortal(
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 950,
        pointerEvents: 'auto',
      }}
    >
      {/* Dimmed Backdrop with Spotlight Cutout */}
      {rect ? (
        <div
          onClick={onClose}
          style={{
            position: 'fixed',
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
            borderRadius: step.radius,
            boxShadow: '0 0 0 9999px rgba(15, 23, 42, 0.72)',
            border: '2px solid rgba(255, 255, 255, 0.88)',
            transition: 'all 0.36s cubic-bezier(0.22, 1, 0.36, 1)',
            pointerEvents: 'none',
          }}
        />
      ) : (
        <div
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.72)',
          }}
        />
      )}

      {/* Click-blocker overlay */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'transparent',
          pointerEvents: 'auto',
        }}
      />

      {/* Apple-Style Coachmark Card */}
      <div
        key={step.id}
        className="anim-tab"
        style={{
          position: 'fixed',
          top: tooltipTop,
          left: '50%',
          transform: 'translateX(-50%)',
          width: Math.min(344, vw - 32),
          background: '#ffffff',
          borderRadius: 24,
          padding: '16px 18px 14px',
          border: '1px solid var(--border-subtle)',
          boxShadow: '0 24px 60px rgba(15, 23, 42, 0.36)',
          zIndex: 952,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <div className="font-display" style={{ fontSize: 16.5, fontWeight: 800, color: '#0f172a', lineHeight: 1.25 }}>
            {step.title}
          </div>

          <div style={{ display: 'flex', gap: 5, flexShrink: 0 }}>
            {STEPS.map((s, i) => (
              <span
                key={s.id}
                style={{
                  width: i === stepIdx ? 16 : 6,
                  height: 6,
                  borderRadius: 999,
                  background: i === stepIdx ? 'var(--accent-text)' : '#e2e8f0',
                  transition: 'all 0.25s ease',
                }}
              />
            ))}
          </div>
        </div>
        <p style={{ fontSize: 12.5, color: '#475569', marginTop: 6, lineHeight: 1.45 }}>
          {step.desc}
        </p>

        {/* Visual Micro-Hint for Step 1 (Pull Down) & Step 3 (Red Library Island) */}
        {step.hint === 'drag' && (
          <div
            style={{
              marginTop: 10,
              padding: '7px 11px',
              borderRadius: 12,
              background: '#f8fafc',
              border: '1px solid #f1f5f9',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              fontSize: 11.5,
              fontWeight: 700,
              color: '#0f172a',
            }}
          >
            <ArrowDown size={14} color="var(--accent-text)" />
            <span>Pull Dynamic Island down past 50%</span>
          </div>
        )}

        {step.hint === 'library' && (
          <div
            style={{
              marginTop: 10,
              padding: '6px 12px',
              borderRadius: 999,
              background: 'var(--hero-bg)',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 11,
              fontWeight: 800,
              boxShadow: '0 6px 16px rgba(220, 38, 38, 0.28)',
            }}
          >
            <CreditCard size={12} />
            <span>Get Library Card</span>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginTop: 14 }}>
          <button
            type="button"
            onClick={onClose}
            style={{
              padding: '8px 14px',
              borderRadius: 999,
              border: 'none',
              background: '#f1f5f9',
              color: '#64748b',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Skip
          </button>

          <button
            type="button"
            onClick={() => {
              if (isLast) {
                onClose();
              } else {
                setStepIdx((i) => i + 1);
              }
            }}
            className="font-display"
            style={{
              padding: '9px 20px',
              borderRadius: 999,
              border: 'none',
              background: 'var(--btn-grad)',
              color: '#ffffff',
              fontSize: 12.5,
              fontWeight: 800,
              boxShadow: '0 8px 20px rgba(217, 35, 46, 0.26)',
              cursor: 'pointer',
            }}
          >
            {isLast ? 'Got It' : 'Next'}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
