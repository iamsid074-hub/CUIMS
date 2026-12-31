import crypto from 'crypto';

export const CUIMS_BASE = 'https://students.cuchd.in';
const SECRET = process.env.CUIMS_SESSION_SECRET || 'cuims-redesign-ephemeral-session-key-32b';

function getKey() {
  return crypto.createHash('sha256').update(SECRET).digest();
}

export function encryptSession(payload) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', getKey(), iv);
  const json = JSON.stringify(payload);
  const encrypted = Buffer.concat([cipher.update(json, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, encrypted]).toString('base64url');
}

export function decryptSession(token) {
  if (!token) return null;
  try {
    const raw = Buffer.from(token, 'base64url');
    const iv = raw.subarray(0, 12);
    const tag = raw.subarray(12, 28);
    const data = raw.subarray(28);
    const decipher = crypto.createDecipheriv('aes-256-gcm', getKey(), iv);
    decipher.setAuthTag(tag);
    const decrypted = Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8');
    return JSON.parse(decrypted);
  } catch {
    return null;
  }
}

export function parseCookiesFromReq(req) {
  const header = req.headers?.cookie || '';
  const map = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      map[k] = decodeURIComponent(v);
    }
  }
  return map;
}

export function setCookieHeader(res, name, value, maxAgeSec = 3600) {
  const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAgeSec}`,
  ];
  if (isProd) parts.push('Secure');
  const existing = res.getHeader('Set-Cookie');
  const next = Array.isArray(existing) ? [...existing, parts.join('; ')] : existing ? [existing, parts.join('; ')] : [parts.join('; ')];
  res.setHeader('Set-Cookie', next);
}

export function mergeSetCookies(existingMap = {}, setCookieHeaders = []) {
  const next = { ...existingMap };
  for (const raw of setCookieHeaders) {
    const first = String(raw).split(';')[0];
    const idx = first.indexOf('=');
    if (idx > 0) {
      const k = first.slice(0, idx).trim();
      const v = first.slice(idx + 1).trim();
      if (v) next[k] = v;
    }
  }
  return next;
}

export function formatCookieHeader(cookieMap = {}) {
  return Object.entries(cookieMap)
    .map(([k, v]) => `${k}=${v}`)
    .join('; ');
}

export function getSetCookiesArray(headers) {
  if (typeof headers.getSetCookie === 'function') {
    return headers.getSetCookie();
  }
  const single = headers.get('set-cookie');
  return single ? [single] : [];
}

export async function fetchWithJar(url, options = {}, cookieMap = {}, maxRedirects = 5) {
  let currentUrl = url.startsWith('http') ? url : `${CUIMS_BASE}/${url.replace(/^\/+/, '')}`;
  let jar = { ...cookieMap };
  let res;

  for (let i = 0; i <= maxRedirects; i++) {
    const headers = {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      ...(options.headers || {}),
    };
    const cookieStr = formatCookieHeader(jar);
    if (cookieStr) headers['Cookie'] = cookieStr;

    res = await fetch(currentUrl, {
      ...options,
      headers,
      redirect: 'manual',
    });

    jar = mergeSetCookies(jar, getSetCookiesArray(res.headers));

    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get('location');
      if (!loc) break;
      currentUrl = new URL(loc, currentUrl).toString();
      // Switch to GET after redirect
      options = { headers: options.headers ? { 'User-Agent': headers['User-Agent'] } : {} };
      continue;
    }
    break;
  }

  return { res, finalUrl: currentUrl, cookies: jar };
}
