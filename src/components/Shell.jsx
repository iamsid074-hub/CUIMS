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
  CreditCard,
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
  attendanceBar = null,
  libraryAction = null,
}) {
  const [islandPressed, setIslandPressed] = useState(false);
  const showAttBar = Boolean(attendanceBar && typeof attendanceBar.pct === 'number');
  const showLibBtn = Boolean(libraryAction);
  const hasContent = canGoBack || Boolean(title) || showAttBar || showLibBtn;
  const islandWidth = showAttBar ? 248 : showLibBtn ? 236 : canGoBack ? 210 : title ? 168 : 116;

  const pct = showAttBar ? Math.max(0, Math.min(100, attendanceBar.pct)) : 0;
  const barShade =
    pct >= 76
      ? {
          grad: 'linear-gradient(90deg, #86efac 0%, #22c55e 52%, #16a34a 100%)',
          glow: '0 0 10px rgba(34, 197, 94, 0.7)',
          text: '#4ade80',
        }
      : pct >= 75
        ? {
            grad: 'linear-gradient(90deg, #fef08a 0%, #facc15 52%, #eab308 100%)',
            glow: '0 0 10px rgba(250, 204, 21, 0.7)',
            text: '#fde047',
          }
        : {
            grad: 'linear-gradient(90deg, #fca5a5 0%, #ef4444 52%, #dc2626 100%)',
            glow: '0 0 10px rgba(239, 68, 68, 0.7)',
            text: '#f87171',
          };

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
      <div
        role="button"
        tabIndex={0}
        onClick={() => {
          if (showLibBtn) {
            libraryAction();
            return;
          }
          if (canGoBack) onBack?.();
        }}
        onPointerDown={(e) => {
          if (canGoBack || showLibBtn) setIslandPressed(true);
          if (!canGoBack && !showLibBtn) onIslandPointerDown?.(e);
        }}
        onPointerUp={() => setIslandPressed(false)}
        onPointerLeave={() => setIslandPressed(false)}
        onPointerCancel={() => setIslandPressed(false)}
        aria-label={
          showLibBtn
            ? 'Open Library Card'
            : canGoBack
              ? `Go back from ${title}`
              : title || 'Pull down for ID Card'
        }
        style={{
          width: islandWidth,
          height: showAttBar ? 42 : showLibBtn ? 38 : hasContent ? 34 : 30,
          padding: canGoBack ? '0 5px' : hasContent ? '0 12px' : '0 10px',
          borderRadius: 999,
          border: showLibBtn
            ? '1px solid rgba(252, 165, 165, 0.35)'
            : showAttBar
              ? '1px solid rgba(255, 255, 255, 0.14)'
              : 'none',
          background: showLibBtn
            ? 'linear-gradient(135deg, #7f1d1d 0%, #b91c1c 52%, #dc2626 100%)'
            : '#000000',
          color: '#ffffff',
          boxShadow: islandPressed
            ? '0 4px 12px rgba(220, 38, 38, 0.25)'
            : showLibBtn
              ? '0 10px 26px rgba(220, 38, 38, 0.38)'
              : showAttBar
                ? '0 10px 28px rgba(15, 23, 42, 0.34)'
                : hasContent
                  ? '0 8px 22px rgba(15, 23, 42, 0.24)'
                  : '0 4px 14px rgba(15, 23, 42, 0.16)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: hasContent ? 'space-between' : 'flex-start',
          cursor: canGoBack || showLibBtn ? 'pointer' : 'grab',
          touchAction: 'none',
          overflow: 'hidden',
          opacity: hideIsland ? 0 : 1,
          transform: islandPressed ? 'scale(0.93)' : 'scale(1)',
          filter: islandPressed ? 'brightness(0.92)' : 'brightness(1)',
          transition:
            'width 0.42s cubic-bezier(0.34, 1.4, 0.64, 1), height 0.36s cubic-bezier(0.34, 1.4, 0.64, 1), transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.15s ease, padding 0.3s ease, box-shadow 0.2s ease, background 0.3s ease',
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
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onBack?.();
            }}
            aria-label="Go back"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 26,
              height: 26,
              borderRadius: '50%',
              border: 'none',
              background: 'rgba(255, 255, 255, 0.18)',
              flexShrink: 0,
              cursor: 'pointer',
            }}
          >
            <ArrowLeft size={13} strokeWidth={2.5} color="#ffffff" />
          </button>
        )}

        {/* Center Content: Library Card Red Action OR Live Attendance Bar OR Page Name */}
        {showLibBtn ? (
          <div
            className="font-display"
            style={{
              flex: 1,
              height: '100%',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              fontSize: 11.5,
              fontWeight: 800,
              letterSpacing: '0.02em',
              padding: '0 6px',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
            }}
          >
            <CreditCard size={13} strokeWidth={2.3} />
            <span>Get Library Card</span>
          </div>
        ) : showAttBar ? (
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              padding: '0 8px',
              minWidth: 0,
            }}
          >
            <div
              className="tabular font-display"
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 5,
                fontSize: 11.5,
                fontWeight: 800,
                lineHeight: 1,
                color: '#ffffff',
                whiteSpace: 'nowrap',
              }}
            >
              <span>Attendance</span>
              <span style={{ color: barShade.text }}>{pct}%</span>
            </div>
            <div
              style={{
                width: '100%',
                maxWidth: 130,
                height: 5,
                borderRadius: 999,
                background: 'rgba(255, 255, 255, 0.16)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${pct}%`,
                  height: '100%',
                  borderRadius: 999,
                  background: barShade.grad,
                  boxShadow: barShade.glow,
                  transition: 'width 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </div>
          </div>
        ) : (
          title && (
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
          )
        )}

        {/* Balancing right spacer when Back arrow is shown so title stays dead-center */}
        {canGoBack && <span style={{ width: 26, flexShrink: 0 }} />}
      </div>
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
