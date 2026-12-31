import React, { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, RefreshCw, ShieldCheck, User } from 'lucide-react';

export default function SignInScreen({ onSignIn, onDemoSignIn }) {
  const [step, setStep] = useState(1); // 1 = User ID, 2 = Password + Captcha
  const [uid, setUid] = useState('');
  const [password, setPassword] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [captchaImg, setCaptchaImg] = useState(null);
  const [preauthToken, setPreauthToken] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleStep1 = async (e) => {
    e?.preventDefault();
    const cleanUid = uid.trim();
    if (!cleanUid) {
      setError('Please enter your CUIMS User ID.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/step1', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ uid: cleanUid }),
      });
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/json')) {
        throw new Error('LIVE_API_UNAVAILABLE');
      }
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'Invalid User ID.');
      } else {
        setCaptchaImg(data.captchaDataUrl || null);
        setPreauthToken(data.preauthToken || '');
        setCaptcha('');
        setStep(2);
      }
    } catch (err) {
      if (err.message === 'LIVE_API_UNAVAILABLE') {
        setError('Live CUIMS API runs on Vercel deployment. Use Demo Mode below to preview locally.');
      } else {
        setError('Could not connect to CUIMS right now. You can use Demo Mode below.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!password) {
      setError('Please enter your password.');
      return;
    }
    if (captchaImg && !captcha.trim()) {
      setError('Please enter the captcha shown above.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ uid: uid.trim(), password, captcha: captcha.trim(), preauthToken }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'Invalid Password or Captcha.');
      } else {
        onSignIn?.({ live: true, uid: data.uid });
      }
    } catch {
      setError('Connection error while verifying with CUIMS.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100%',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        backgroundImage: 'url(/assets/campus-bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center bottom',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Top Brand & Headline */}
      <div style={{ padding: '12px 22px 16px', position: 'relative', zIndex: 2 }}>
        <img
          src="/assets/cu-logo.png"
          alt="Chandigarh University"
          style={{
            height: 62,
            width: 'auto',
            display: 'block',
            borderRadius: 10,
            boxShadow: '0 6px 18px rgba(0, 0, 0, 0.16)',
          }}
        />

        {/* Red accent line */}
        <div
          style={{
            width: 32,
            height: 3,
            borderRadius: 999,
            background: '#ef4444',
            marginTop: 18,
            marginBottom: 10,
          }}
        />

        <h1
          className="font-display"
          style={{
            fontSize: 25,
            fontWeight: 700,
            color: '#ffffff',
            lineHeight: 1.22,
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.18)',
          }}
        >
          A university recognised
          <br />
          on the <em style={{ fontStyle: 'italic', fontWeight: 700 }}>global stage</em>
        </h1>
      </div>

      {/* Main White Sign-In Card */}
      <form
        onSubmit={step === 1 ? handleStep1 : handleLogin}
        style={{
          margin: '4px 20px 26px',
          background: '#ffffff',
          borderRadius: 28,
          padding: '20px 22px 24px',
          boxShadow: '0 20px 50px rgba(15, 23, 42, 0.28)',
          position: 'relative',
          overflow: 'hidden',
          zIndex: 2,
        }}
      >
        {/* Soft pink decorative arc in top-right */}
        <div
          style={{
            position: 'absolute',
            top: -42,
            right: -42,
            width: 120,
            height: 120,
            borderRadius: '50%',
            border: '18px solid rgba(217, 20, 30, 0.1)',
            pointerEvents: 'none',
          }}
        />

        {/* Sign In Heading + Red Dash */}
        <h2
          className="font-display"
          style={{
            fontSize: 26,
            fontWeight: 800,
            color: '#0f172a',
            marginTop: 2,
            letterSpacing: '0.01em',
          }}
        >
          SIGN IN
        </h2>
        <div
          style={{
            width: 34,
            height: 3.5,
            borderRadius: 999,
            background: '#d9141e',
            marginTop: 6,
            marginBottom: 18,
          }}
        />

        {/* Error Banner */}
        {error && (
          <div
            style={{
              marginBottom: 14,
              padding: '10px 12px',
              borderRadius: 12,
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#b91c1c',
              fontSize: 12,
              fontWeight: 600,
              lineHeight: 1.35,
            }}
          >
            {error}
          </div>
        )}

        {/* User ID */}
        <div style={{ marginBottom: 14 }}>
          <label
            style={{
              display: 'block',
              fontSize: 13,
              fontWeight: 600,
              color: '#475569',
              marginBottom: 6,
            }}
          >
            User ID
          </label>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              height: 46,
              padding: '0 14px',
              borderRadius: 12,
              background: step === 2 ? '#f1f5f9' : '#f8fafc',
              border: '1px solid #cbd5e1',
            }}
          >
            <User size={18} color="#475569" strokeWidth={1.7} />
            <input
              value={uid}
              readOnly={step === 2}
              onChange={(e) => setUid(e.target.value)}
              placeholder="Enter CUIMS User ID"
              className="tabular"
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                background: 'transparent',
                color: '#0f172a',
                fontSize: 14.5,
                fontWeight: 500,
              }}
            />
            {step === 2 && (
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setPassword('');
                  setCaptcha('');
                  setError('');
                }}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: '#d9232e',
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Change
              </button>
            )}
          </div>
        </div>

        {/* Step 2: Password + Live CUIMS Captcha */}
        {step === 2 && (
          <>
            <div style={{ marginBottom: 14 }}>
              <label
                style={{
                  display: 'block',
                  fontSize: 13,
                  fontWeight: 600,
                  color: '#475569',
                  marginBottom: 6,
                }}
              >
                Password
              </label>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  height: 46,
                  padding: '0 14px',
                  borderRadius: 12,
                  background: '#f8fafc',
                  border: '1px solid #cbd5e1',
                }}
              >
                <Lock size={18} color="#475569" strokeWidth={1.7} />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Password"
                  style={{
                    flex: 1,
                    border: 'none',
                    outline: 'none',
                    background: 'transparent',
                    color: '#0f172a',
                    fontSize: 14.5,
                    fontWeight: 500,
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#475569',
                    cursor: 'pointer',
                    display: 'flex',
                  }}
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {captchaImg && (
              <div style={{ marginBottom: 16 }}>
                <label
                  style={{
                    display: 'block',
                    fontSize: 13,
                    fontWeight: 600,
                    color: '#475569',
                    marginBottom: 6,
                  }}
                >
                  Security Captcha
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <img
                    src={captchaImg}
                    alt="CUIMS Captcha"
                    style={{
                      height: 42,
                      borderRadius: 10,
                      border: '1px solid #cbd5e1',
                      background: '#f8fafc',
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleStep1}
                    title="Refresh Captcha"
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 10,
                      border: '1px solid #cbd5e1',
                      background: '#f8fafc',
                      color: '#475569',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <RefreshCw size={15} />
                  </button>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    height: 44,
                    padding: '0 14px',
                    borderRadius: 12,
                    background: '#f8fafc',
                    border: '1px solid #cbd5e1',
                  }}
                >
                  <ShieldCheck size={17} color="#475569" strokeWidth={1.7} />
                  <input
                    value={captcha}
                    onChange={(e) => setCaptcha(e.target.value)}
                    placeholder="Type Captcha"
                    style={{
                      flex: 1,
                      border: 'none',
                      outline: 'none',
                      background: 'transparent',
                      color: '#0f172a',
                      fontSize: 14,
                      fontWeight: 600,
                    }}
                  />
                </div>
              </div>
            )}
          </>
        )}

        {/* Primary Action Pill Button */}
        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            height: 48,
            borderRadius: 999,
            border: 'none',
            background: 'linear-gradient(90deg, #e11d2a 0%, #c8101c 100%)',
            color: '#ffffff',
            fontSize: 15.5,
            fontWeight: 700,
            cursor: loading ? 'wait' : 'pointer',
            opacity: loading ? 0.78 : 1,
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 20px rgba(217, 20, 30, 0.3)',
          }}
        >
          <span>{loading ? 'Connecting to CUIMS...' : step === 1 ? 'Next' : 'Login to CUIMS'}</span>
          <ArrowRight
            size={18}
            style={{ position: 'absolute', right: 18 }}
          />
        </button>

        {/* Forgot Password */}
        <div style={{ textAlign: 'center', marginTop: 14 }}>
          <button
            type="button"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#0062cc',
              fontSize: 13.5,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Forgot Password?
          </button>
        </div>

        {/* OR Divider */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            margin: '14px 0',
            color: '#64748b',
            fontSize: 12.5,
            fontWeight: 600,
          }}
        >
          <div style={{ flex: 1, height: 1, background: '#e2e8f0' }} />
          <span>OR</span>
          <div style={{ flex: 1, height: 1, background: '#e2e8f0' }} />
        </div>

        {/* Preview Demo Mode */}
        <button
          type="button"
          onClick={() => onDemoSignIn?.()}
          style={{
            width: '100%',
            height: 44,
            borderRadius: 999,
            border: 'none',
            background: '#e5e9f0',
            color: '#0f172a',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
            marginBottom: 12,
          }}
        >
          Continue in Demo Mode
        </button>

        {/* Click Here for Registration */}
        <button
          type="button"
          style={{
            width: '100%',
            height: 44,
            borderRadius: 999,
            border: '1.5px solid #1d63dc',
            background: '#ffffff',
            color: '#0056b3',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Click Here for Registration
        </button>
      </form>
    </div>
  );
}
