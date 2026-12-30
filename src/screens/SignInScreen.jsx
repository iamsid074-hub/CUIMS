import React, { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, User } from 'lucide-react';

export default function SignInScreen({ onSignIn }) {
  const [uid, setUid] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSignIn?.();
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
        onSubmit={handleSubmit}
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
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
            }}
          >
            <User size={18} color="#475569" strokeWidth={1.7} />
            <input
              value={uid}
              onChange={(e) => setUid(e.target.value)}
              placeholder="Enter User ID"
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
          </div>
        </div>

        {/* Password */}
        <div style={{ marginBottom: 18 }}>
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

        {/* Login Pill Button */}
        <button
          type="submit"
          style={{
            width: '100%',
            height: 48,
            borderRadius: 999,
            border: 'none',
            background: 'linear-gradient(90deg, #e11d2a 0%, #c8101c 100%)',
            color: '#ffffff',
            fontSize: 15.5,
            fontWeight: 700,
            cursor: 'pointer',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 20px rgba(217, 20, 30, 0.3)',
          }}
        >
          <span>Login</span>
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

        {/* Go Back */}
        <button
          type="button"
          style={{
            width: '100%',
            height: 44,
            borderRadius: 999,
            border: 'none',
            background: '#e5e9f0',
            color: '#0f172a',
            fontSize: 14.5,
            fontWeight: 700,
            cursor: 'pointer',
            marginBottom: 12,
          }}
        >
          Go Back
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
