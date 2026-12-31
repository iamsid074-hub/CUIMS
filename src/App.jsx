import React, { useState, useEffect, useRef } from 'react';
import { HomeTopBar, BottomNav } from './components/Shell';
import { DynamicIDCardContent } from './components/DynamicIDCard';
import SignInScreen from './screens/SignInScreen';
import HomeScreen from './screens/HomeScreen';
import MenuScreen from './screens/MenuScreen';
import ExaminationScreen from './screens/ExaminationScreen';
import {
  AttendanceScreen,
  TimetableScreen,
  LeaveScreen,
  MessagesScreen,
  HostelScreen,
  AccountsScreen,
  EventsScreen,
  QueriesScreen,
  FeedbackScreen,
  SettingsScreen,
  ProfileScreen,
} from './screens/ServiceScreens';
import {
  CoursesScreen,
  ResourceLibraryScreen,
  TransportScreen,
  LibraryScreen,
  DCPDScreen,
  NocDocsScreen,
  QuickPortalScreen,
} from './screens/StudentPackScreens';

export default function App() {
  const [startupSplash, setStartupSplash] = useState(true);
  const [screen, setScreen] = useState('signin');
  const [prevScreen, setPrevScreen] = useState('home');
  const [subBack, setSubBack] = useState(null);
  const [navAnim, setNavAnim] = useState('anim-tab');
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuClosing, setMenuClosing] = useState(false);
  const [launchingCU, setLaunchingCU] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStartupSplash(false), 1450);
    return () => clearTimeout(timer);
  }, []);

  const handleLoginSuccess = () => {
    setLaunchingCU(true);
    setTimeout(() => {
      setLaunchingCU(false);
      navigateTo('home');
    }, 850);
  };

  const closeMenuWithAnim = (afterClose) => {
    if (!menuOpen) {
      afterClose?.();
      return;
    }
    setMenuClosing(true);
    setTimeout(() => {
      setMenuOpen(false);
      setMenuClosing(false);
      afterClose?.();
    }, 250);
  };

  // Dynamic Island Pull-Down ID Card state
  const [pullPx, setPullPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [idOpen, setIdOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [closeDragPx, setCloseDragPx] = useState(0);
  const [isClosingDrag, setIsClosingDrag] = useState(false);
  const dragStartY = useRef(0);
  const closeDragStartY = useRef(0);

  const closeIDCard = () => {
    setIsClosing(true);
    setIdOpen(false);
    setTimeout(() => {
      setIsClosing(false);
    }, 420);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
  }, []);

  const rootTabs = ['home', 'leave', 'messages'];

  const navigateTo = (target) => {
    if (target === 'menu') {
      if (menuOpen) {
        closeMenuWithAnim();
      } else {
        setMenuClosing(false);
        setMenuOpen(true);
      }
      return;
    }
    if (menuOpen) {
      closeMenuWithAnim(() => {
        setSubBack(null);
        setPrevScreen('home');
        setNavAnim('anim-push');
        setScreen(target);
      });
      return;
    }
    setSubBack(null);
    setPrevScreen(screen);
    const isTabSwitch = rootTabs.includes(target) && rootTabs.includes(screen);
    setNavAnim(isTabSwitch ? 'anim-tab' : 'anim-push');
    setScreen(target);
  };

  useEffect(() => {
    if (!isDragging) return;

    const maxDrag = Math.max(360, window.innerHeight * 0.55);

    const handleMove = (e) => {
      const delta = Math.max(0, Math.min(maxDrag + 40, e.clientY - dragStartY.current));
      setPullPx(delta);
    };

    const handleUp = (e) => {
      const delta = Math.max(0, e.clientY - dragStartY.current);
      setIsDragging(false);
      // Require dragging past half the screen (> 52% of viewport height) to snap open
      if (delta > window.innerHeight * 0.52) {
        setIdOpen(true);
      } else if (delta > 4) {
        setIsClosing(true);
        setTimeout(() => setIsClosing(false), 380);
      }
      setPullPx(0);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, [isDragging]);

  useEffect(() => {
    if (!isClosingDrag) return;

    const handleMove = (e) => {
      const upDelta = Math.max(0, Math.min(220, closeDragStartY.current - e.clientY));
      setCloseDragPx(upDelta);
    };

    const handleUp = (e) => {
      const upDelta = Math.max(0, closeDragStartY.current - e.clientY);
      setIsClosingDrag(false);
      setCloseDragPx(0);
      if (upDelta > 55) {
        closeIDCard();
      }
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, [isClosingDrag]);

  if (startupSplash || launchingCU) {
    return (
      <div
        className="app-shell"
        style={{
          background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Faint oversized CUIMS watermark behind wordmark */}
        <div
          aria-hidden="true"
          className="font-display"
          style={{
            position: 'absolute',
            fontSize: 132,
            fontWeight: 900,
            fontStyle: 'italic',
            letterSpacing: '-0.05em',
            color: 'rgba(15, 23, 42, 0.04)',
            userSelect: 'none',
            pointerEvents: 'none',
            whiteSpace: 'nowrap',
            animation: 'cuimsWatermarkDrift 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
          }}
        >
          CUIMS
        </div>

        {/* Crisp CUIMS Wordmark */}
        <div
          className="font-display"
          style={{
            position: 'relative',
            zIndex: 1,
            fontSize: 48,
            fontWeight: 900,
            fontStyle: 'italic',
            letterSpacing: '-0.04em',
            lineHeight: 1,
            textShadow: '0 10px 26px rgba(220, 38, 38, 0.14)',
            animation: 'cuimsWordmarkIn 0.65s cubic-bezier(0.22, 1, 0.36, 1) both',
          }}
        >
          <span style={{ color: '#dc2626' }}>CU</span>
          <span style={{ color: '#111827' }}>IMS</span>
        </div>

        {/* Crimson Divider Dash */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            width: 24,
            height: 3,
            borderRadius: 999,
            background: '#dc2626',
            marginTop: 14,
            animation: 'cuimsDashExpand 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both',
          }}
        />

        {/* Chandigarh University */}
        <div
          className="font-display"
          style={{
            position: 'relative',
            zIndex: 1,
            marginTop: 14,
            fontSize: 11.5,
            fontWeight: 700,
            letterSpacing: '0.24em',
            color: '#1e293b',
            animation: 'cuimsSubIn 0.5s ease 0.3s both',
          }}
        >
          CHANDIGARH UNIVERSITY
        </div>

        {/* Unified Information Management System */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            marginTop: 8,
            fontSize: 9.5,
            fontWeight: 500,
            letterSpacing: '0.02em',
            color: '#64748b',
            animation: 'cuimsSubIn 0.5s ease 0.42s both',
          }}
        >
          Unified Information Management System
        </div>
      </div>
    );
  }

  if (screen === 'signin') {
    return (
      <div
        className="app-shell"
        style={{
          backgroundImage: 'url(/assets/campus-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <main className="app-scroll no-nav" style={{ paddingBottom: 0 }}>
          <SignInScreen onSignIn={handleLoginSuccess} />
        </main>
      </div>
    );
  }

  const isRootTab = rootTabs.includes(screen);
  const canGoBack = !isRootTab || Boolean(subBack);
  const handleBack = () => {
    if (subBack) {
      subBack();
    } else {
      setNavAnim('anim-pop');
      setScreen(prevScreen);
    }
  };
  const PAGE_TITLES = {
    home: '',
    leave: 'Leave',
    messages: 'Messages',
    announcements: 'Announcements',
    examination: 'Examination',
    attendance: 'Attendance',
    timetable: 'Time Table',
    hostel: 'Hostel',
    accounts: 'Accounts',
    events: 'Events',
    srms: 'SRMS',
    queries: 'Queries',
    feedback: 'Feedback',
    settings: 'Settings',
    profile: 'Profile',
    courses: 'Courses',
    resources: 'Resources',
    transport: 'Transport',
    library: 'Library',
    dcpd: 'DCPD',
    lms: 'CU LMS',
    'uni-email': 'University Email',
    'noc-docs': 'NOC & Docs',
    facilitation: 'Facilitation',
  };
  const islandTitle = menuOpen && !menuClosing ? 'Menu' : PAGE_TITLES[screen] || '';
  const activeNavTab = menuOpen && !menuClosing ? 'menu' : isRootTab ? screen : 'home';

  const startIslandPull = (e) => {
    if (canGoBack || isClosing) return;
    dragStartY.current = e.clientY;
    setIsDragging(true);
    setPullPx(0);
  };

  const startCloseSwipe = (e) => {
    if (!idOpen || isClosing) return;
    closeDragStartY.current = e.clientY;
    setIsClosingDrag(true);
    setCloseDragPx(0);
  };

  const maxDrag = typeof window !== 'undefined' ? Math.max(360, window.innerHeight * 0.55) : 440;
  const tearThreshold = typeof window !== 'undefined' ? window.innerHeight * 0.52 : 380;
  const closeProgress = isClosingDrag ? Math.min(1, closeDragPx / 180) : 0;
  const progress = idOpen ? 1 - closeProgress * 0.72 : Math.min(1, pullPx / maxDrag);
  const isReadyToTear = isDragging && pullPx > tearThreshold;
  const showMorphOverlay = idOpen || isDragging || isClosing;

  // Elastic Gum-Stretch geometry
  const detachProgress = isDragging ? Math.max(0, (progress - 0.28) / 0.72) : 0;
  const cardTop = idOpen ? 72 - closeProgress * 58 : 14 + detachProgress * 58;
  const morphWidth = idOpen
    ? 344 - closeProgress * 228
    : progress < 0.16
      ? 116 - (progress / 0.16) * 12
      : 104 + ((progress - 0.16) / 0.84) * 240;
  const morphHeight = idOpen ? 536 - closeProgress * 506 : 30 + progress * 506;
  const morphRadius = idOpen
    ? 28 + closeProgress * 971
    : 999 - Math.min(1, progress * 1.15) * 971;
  const cardSurfaceOpacity = idOpen
    ? Math.max(0, 1 - closeProgress * 1.15)
    : Math.min(1, Math.max(0, (progress - 0.28) / 0.45));

  // Gum neck bridge between anchored top island (top: 14) and detaching card
  const neckGap = isDragging && !idOpen ? Math.max(0, cardTop - 20) : 0;
  const neckWaist = isReadyToTear
    ? 8
    : Math.max(12, 62 - detachProgress * 48);

  return (
    <div className="app-shell">
      {/* Layer 1: Progressive Liquid Glass Blur Backdrop */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: 460,
          height: 68,
          zIndex: 20,
          background:
            'linear-gradient(180deg, rgba(248, 244, 245, 0.92) 0%, rgba(248, 244, 245, 0.68) 54%, rgba(248, 244, 245, 0) 100%)',
          backdropFilter: 'blur(26px) saturate(180%)',
          WebkitBackdropFilter: 'blur(26px) saturate(180%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, #000 0%, #000 56%, rgba(0,0,0,0.45) 80%, transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, #000 0%, #000 56%, rgba(0,0,0,0.45) 80%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Layer 2: Solid Black Dynamic Island */}
      <div
        style={{
          position: 'fixed',
          top: 8,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: 460,
          zIndex: 26,
          pointerEvents: 'none',
        }}
      >
        <div style={{ pointerEvents: 'auto' }}>
          <HomeTopBar
            canGoBack={canGoBack}
            title={islandTitle}
            onBack={handleBack}
            onIslandPointerDown={startIslandPull}
            hideIsland={isDragging || isClosing}
          />
        </div>
      </div>

      {/* Dimmed Blur Backdrop when Dynamic Island ID Card stretches/opens */}
      {showMorphOverlay && (
        <div
          onClick={() => idOpen && closeIDCard()}
          style={{
            position: 'fixed',
            inset: 0,
            background: `rgba(15, 23, 42, ${idOpen ? 0.44 * (1 - closeProgress * 0.5) : 0.44 * progress})`,
            backdropFilter: `blur(${Math.round(10 * progress)}px)`,
            WebkitBackdropFilter: `blur(${Math.round(10 * progress)}px)`,
            zIndex: 35,
            pointerEvents: idOpen ? 'auto' : 'none',
            transition: isDragging || isClosingDrag ? 'none' : 'all 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
      )}

      {/* Elastic Gum-Stretch Neck Bridge (anchored at top: 14, thins out before tear-off) */}
      {isDragging && !idOpen && neckGap > 2 && (
        <div
          style={{
            position: 'fixed',
            top: 14,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 120,
            height: neckGap + 24,
            zIndex: 39,
            pointerEvents: 'none',
          }}
        >
          {/* Anchored top gum bulb */}
          <div
            style={{
              width: isReadyToTear ? 112 : 116,
              height: 28,
              margin: '0 auto',
              borderRadius: 999,
              background: '#000000',
              transition: 'width 0.18s ease',
            }}
          />
          {/* Concave metaball neck */}
          <svg
            width="120"
            height={neckGap + 12}
            viewBox={`0 0 120 ${neckGap + 12}`}
            style={{ display: 'block', marginTop: -12 }}
          >
            <path
              d={`M ${60 - 44} 0 Q ${60 - neckWaist * 0.5} ${(neckGap + 12) * 0.52} ${60 - Math.min(54, neckWaist * 0.85)} ${neckGap + 12} L ${60 + Math.min(54, neckWaist * 0.85)} ${neckGap + 12} Q ${60 + neckWaist * 0.5} ${(neckGap + 12) * 0.52} ${60 + 44} 0 Z`}
              fill="#000000"
            />
          </svg>
        </div>
      )}

      {/* Stretching Dynamic Island -> Detached Floating ID Card Morph */}
      {showMorphOverlay && (
        <div
          onPointerDown={startCloseSwipe}
          style={{
            position: 'fixed',
            top: cardTop,
            left: '50%',
            transform: `translateX(-50%) scale(${isReadyToTear ? 1.02 : 1})`,
            width: morphWidth,
            height: morphHeight,
            borderRadius: morphRadius,
            background: '#000000',
            boxShadow: isReadyToTear
              ? '0 28px 66px rgba(217, 35, 46, 0.34), 0 12px 30px rgba(15, 23, 42, 0.38)'
              : '0 24px 60px rgba(15, 23, 42, 0.36)',
            overflow: 'hidden',
            zIndex: 40,
            cursor: idOpen ? 'grab' : 'default',
            touchAction: 'none',
            transition:
              isDragging || isClosingDrag
                ? 'transform 0.16s ease, box-shadow 0.2s ease'
                : 'all 0.48s cubic-bezier(0.22, 1.32, 0.36, 1)',
          }}
        >
          {/* Elastic Pull Hint inside black capsule before card illuminates */}
          {isDragging && cardSurfaceOpacity < 0.75 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                opacity: Math.max(0, 1 - cardSurfaceOpacity * 1.4),
                pointerEvents: 'none',
                padding: '0 12px',
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: isReadyToTear ? '#22c55e' : '#ef4444',
                  boxShadow: isReadyToTear
                    ? '0 0 10px rgba(34, 197, 94, 0.85)'
                    : '0 0 8px rgba(239, 68, 68, 0.75)',
                }}
              />
              {progress > 0.12 && (
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    letterSpacing: '0.03em',
                    color: 'rgba(255, 255, 255, 0.88)',
                    textAlign: 'center',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {isReadyToTear ? 'Release to detach ID' : 'Pull down for ID'}
                </span>
              )}
            </div>
          )}

          {/* Smoothly cross-fading White CU ID Card Surface */}
          <div
            style={{
              width: 344,
              height: 536,
              background: '#ffffff',
              borderRadius: morphRadius,
              opacity: cardSurfaceOpacity,
              transform: `scale(${0.84 + 0.16 * progress})`,
              transformOrigin: 'top center',
              transition:
                isDragging || isClosingDrag
                  ? 'none'
                  : 'opacity 0.24s ease, transform 0.44s cubic-bezier(0.22, 1.32, 0.36, 1)',
            }}
          >
            <DynamicIDCardContent />
          </div>
        </div>
      )}

      {/* Drag-Up Handle Pill Below Open ID Card */}
      {idOpen && !isClosing && (
        <div
          onPointerDown={startCloseSwipe}
          style={{
            position: 'fixed',
            top: 624 - closeProgress * 58,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
            zIndex: 41,
            cursor: 'grab',
            touchAction: 'none',
            padding: '8px 24px',
            opacity: 1 - closeProgress,
          }}
        >
          <div
            style={{
              width: 52,
              height: 5,
              borderRadius: 999,
              background: 'rgba(255, 255, 255, 0.85)',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)',
            }}
          />
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.88)',
              letterSpacing: '0.02em',
            }}
          >
            Drag up to close
          </span>
        </div>
      )}

      <main className="app-scroll">
        <div key={screen} className={navAnim}>
          {screen === 'home' && <HomeScreen onNavigate={navigateTo} />}
          {screen === 'examination' && (
            <ExaminationScreen onRegisterSubBack={setSubBack} />
          )}
          {screen === 'attendance' && <AttendanceScreen />}
          {screen === 'timetable' && <TimetableScreen />}
          {screen === 'leave' && <LeaveScreen onRegisterSubBack={setSubBack} />}
          {screen === 'messages' && <MessagesScreen key="msg" initialTab="messages" />}
          {screen === 'announcements' && <MessagesScreen key="ann" initialTab="announcements" />}
          {screen === 'hostel' && <HostelScreen />}
          {screen === 'accounts' && <AccountsScreen />}
          {screen === 'events' && <EventsScreen />}
          {(screen === 'srms' || screen === 'queries') && <QueriesScreen />}
          {screen === 'feedback' && <FeedbackScreen />}
          {screen === 'settings' && <SettingsScreen />}
          {screen === 'profile' && <ProfileScreen />}
          {screen === 'courses' && <CoursesScreen />}
          {screen === 'resources' && <ResourceLibraryScreen />}
          {screen === 'transport' && <TransportScreen />}
          {screen === 'library' && <LibraryScreen />}
          {screen === 'dcpd' && <DCPDScreen />}
          {screen === 'noc-docs' && <NocDocsScreen />}
          {(screen === 'lms' || screen === 'uni-email' || screen === 'facilitation') && (
            <QuickPortalScreen mode={screen} />
          )}
        </div>
      </main>

      {/* Right-Half Floating Menu Drawer + Blurred Dimmed Backdrop */}
      {(menuOpen || menuClosing) && (
        <>
          <div
            onClick={() => closeMenuWithAnim()}
            className={menuClosing ? 'anim-backdrop-exit' : 'anim-backdrop'}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(15, 23, 42, 0.34)',
              backdropFilter: 'blur(9px)',
              WebkitBackdropFilter: 'blur(9px)',
              zIndex: 28,
            }}
          />
          <div
            className={`${menuClosing ? 'anim-drawer-right-exit' : 'anim-drawer-right'} no-scrollbar`}
            style={{
              position: 'fixed',
              top: 56,
              bottom: 90,
              right: 'max(12px, calc(50% - 218px))',
              width: 'min(340px, 76vw)',
              borderRadius: 26,
              background: '#f4f7fb',
              border: '1px solid #e2ecf8',
              boxShadow: '-12px 16px 40px rgba(15, 23, 42, 0.22)',
              overflowY: 'auto',
              paddingTop: 10,
              zIndex: 29,
            }}
          >
            <MenuScreen
              onNavigate={navigateTo}
              onLogout={() => closeMenuWithAnim(() => setScreen('signin'))}
            />
          </div>
        </>
      )}

      <BottomNav activeTab={activeNavTab} onChange={navigateTo} />
    </div>
  );
}
