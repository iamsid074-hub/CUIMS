import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  Home,
  CalendarCheck,
  MessageCircle,
  Wifi,
  BatteryFull,
  Signal,
  ArrowLeft,
} from 'lucide-react';

export function StatusBar() {
  return (
    <div className="status-bar">
      <span className="tabular" style={{ fontSize: 12.5, fontWeight: 600 }}>
        9:41
      </span>
      <div className="punch-hole" />
      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
        <Signal size={13} strokeWidth={2.2} />
        <Wifi size={13} strokeWidth={2.2} />
        <BatteryFull size={15} strokeWidth={2.2} />
      </div>
    </div>
  );
}

export function HomeTopBar({
  canGoBack = false,
  title = '',
  onBack,
  onIslandPointerDown,
  hideIsland = false,
}) {
  const hasContent = canGoBack || Boolean(title);
  const islandWidth = canGoBack ? 210 : title ? 168 : 116;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6px 20px 8px',
        flexShrink: 0,
      }}
    >
      {/* Dynamic Island — expands smoothly in width for title & Back arrow; title always centered */}
      <button
        type="button"
        onClick={() => canGoBack && onBack?.()}
        onPointerDown={(e) => {
          if (!canGoBack) onIslandPointerDown?.(e);
        }}
        aria-label={canGoBack ? `Go back from ${title}` : title || 'Pull down for ID Card'}
        style={{
          width: islandWidth,
          height: hasContent ? 34 : 30,
          padding: canGoBack ? '0 4px' : hasContent ? '0 12px' : '0 10px',
          borderRadius: 999,
          border: 'none',
          background: '#000000',
          color: '#ffffff',
          boxShadow: hasContent
            ? '0 8px 22px rgba(15, 23, 42, 0.24)'
            : '0 4px 14px rgba(15, 23, 42, 0.16)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: hasContent ? 'space-between' : 'flex-start',
          cursor: canGoBack ? 'pointer' : 'grab',
          touchAction: 'none',
          overflow: 'hidden',
          opacity: hideIsland ? 0 : 1,
          transition:
            'width 0.38s cubic-bezier(0.34, 1.56, 0.64, 1), height 0.3s ease, padding 0.3s ease, box-shadow 0.3s ease',
        }}
      >
        {/* Pinpoint green dot at extreme left ONLY when idle */}
        {!hasContent && (
          <span
            style={{
              width: 3,
              height: 3,
              borderRadius: '50%',
              background: '#22c55e',
              flexShrink: 0,
            }}
          />
        )}

        {/* Back arrow hugging the extreme left concentric edge */}
        {canGoBack && (
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 24,
              height: 24,
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.16)',
              flexShrink: 0,
            }}
          >
            <ArrowLeft size={13} strokeWidth={2.5} color="#ffffff" />
          </span>
        )}

        {/* Current Page Name — always centered */}
        {title && (
          <span
            className="font-display"
            style={{
              flex: 1,
              textAlign: 'center',
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.01em',
              color: '#ffffff',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              padding: '0 4px',
            }}
          >
            {title}
          </span>
        )}

        {/* Balancing right spacer when Back arrow is shown so title stays dead-center */}
        {canGoBack && <span style={{ width: 24, flexShrink: 0 }} />}
      </button>
    </div>
  );
}

export function BottomNav({ activeTab = 'home', onChange }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'leave', label: 'Leave', icon: CalendarCheck },
    { id: 'messages', label: 'Messages', icon: MessageCircle },
    { id: 'menu', label: 'Menu', icon: Menu },
  ];

  const activeIdx = Math.max(
    0,
    tabs.findIndex((t) => t.id === activeTab)
  );

  const trackRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [dragPct, setDragPct] = useState(null); // 0..300 (in % of pill width)
  const startXRef = useRef(0);
  const didDragRef = useRef(false);

  const updateDragFromClientX = (clientX) => {
    if (!trackRef.current) return 0;
    const rect = trackRef.current.getBoundingClientRect();
    const pillW = rect.width / 4;
    // Center pill on pointer, clamped cleanly inside [0, rect.width - pillW]
    const x = Math.max(0, Math.min(rect.width - pillW, clientX - rect.left - pillW / 2));
    const pct = (x / pillW) * 100;
    setDragPct(pct);
    return pct;
  };

  useEffect(() => {
    if (!dragging) return;

    const handleMove = (e) => {
      if (Math.abs(e.clientX - startXRef.current) > 4) {
        didDragRef.current = true;
      }
      if (didDragRef.current) {
        updateDragFromClientX(e.clientX);
      }
    };

    const handleUp = (e) => {
      setDragging(false);
      if (didDragRef.current && trackRef.current) {
        const pct = updateDragFromClientX(e.clientX);
        const nearestIdx = Math.max(0, Math.min(3, Math.round(pct / 100)));
        onChange?.(tabs[nearestIdx].id);
      }
      setDragPct(null);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [dragging, onChange]);

  const currentTranslatePct = dragPct !== null ? dragPct : activeIdx * 100;
  const previewIdx = dragPct !== null ? Math.round(dragPct / 100) : activeIdx;

  return (
    <nav
      style={{
        position: 'fixed',
        bottom: 14,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'calc(100% - 32px)',
        maxWidth: 428,
        height: 64,
        padding: 5,
        borderRadius: 32,
        background:
          'linear-gradient(135deg, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.12) 100%)',
        backdropFilter: 'blur(12px) saturate(185%)',
        WebkitBackdropFilter: 'blur(12px) saturate(185%)',
        border: '1px solid rgba(255, 255, 255, 0.65)',
        boxShadow:
          'inset 0 1.5px 1px rgba(255, 255, 255, 0.85), inset 0 -1px 1px rgba(15, 23, 42, 0.08), 0 12px 32px rgba(15, 23, 42, 0.14)',
        overflow: 'hidden',
        touchAction: 'none',
        zIndex: 30,
      }}
    >
      {/* Inner 100% Track so Slider Never Exceeds Dockbar */}
      <div
        ref={trackRef}
        onPointerDown={(e) => {
          startXRef.current = e.clientX;
          didDragRef.current = false;
          setDragging(true);
        }}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          alignItems: 'center',
          cursor: dragging ? 'grabbing' : 'grab',
        }}
      >
        {/* Translucent Liquid Glass Sliding Pill */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: 0,
            width: '25%',
            borderRadius: 26,
            background:
              'linear-gradient(180deg, rgba(255, 255, 255, 0.58) 0%, rgba(254, 226, 226, 0.36) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.85)',
            boxShadow:
              '0 4px 14px rgba(217, 35, 46, 0.14), inset 0 1px 1px rgba(255, 255, 255, 0.95)',
            transform: `translateX(${currentTranslatePct}%) scale(${dragPct !== null ? 1.04 : 1})`,
            transition:
              dragPct !== null
                ? 'transform 0.04s linear'
                : 'transform 0.34s cubic-bezier(0.34, 1.56, 0.64, 1)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        {tabs.map((tab, idx) => {
          const Icon = tab.icon;
          const isActive = previewIdx === idx;
          return (
            <button
              key={tab.id}
              onClick={() => {
                if (!didDragRef.current) onChange?.(tab.id);
              }}
              style={{
                position: 'relative',
                zIndex: 1,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 3,
                borderRadius: 26,
                border: 'none',
                background: 'transparent',
                color: isActive ? '#d9232e' : '#1e293b',
                fontSize: 10.5,
                fontWeight: isActive ? 700 : 600,
                cursor: dragging ? 'grabbing' : 'pointer',
                transition: 'color 0.15s ease',
                userSelect: 'none',
              }}
            >
              <Icon
                size={19}
                strokeWidth={isActive ? 2.2 : 1.8}
                fill={isActive && tab.id === 'home' ? '#d9232e' : 'none'}
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
