import * as cheerio from 'cheerio';
import {
  fetchWithJar,
  decryptSession,
  encryptSession,
  parseCookiesFromReq,
  setCookieHeader,
} from '../_cuims.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { password, captcha, preauthToken } =
      typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const reqCookies = parseCookiesFromReq(req);
    const preauth = decryptSession(preauthToken || reqCookies.cuims_preauth);
    if (!preauth) {
      return res.status(400).json({ error: 'Login session expired. Please re-enter User ID.' });
    }
    if (!password) {
      return res.status(400).json({ error: 'Password is required.' });
    }

    const form = new URLSearchParams();
    for (const [k, v] of Object.entries(preauth.hiddenFields || {})) {
      form.set(k, v);
    }
    form.set(preauth.passField, String(password));
    if (captcha !== undefined && preauth.captchaField) {
      form.set(preauth.captchaField, String(captcha || '').trim());
    }
    if (preauth.submitField) {
      form.set(preauth.submitField, preauth.submitValue || 'LOGIN');
    }

    const loginRes = await fetchWithJar(
      preauth.loginUrl,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Referer: preauth.loginUrl,
        },
        body: form.toString(),
      },
      preauth.cookies
    );

    const html = await loginRes.res.text();
    const landedOnHome =
      /StudentHome\.aspx/i.test(loginRes.finalUrl) ||
      /id=["']menu-content["']/i.test(html) ||
      /Logout\(\)/i.test(html);

    if (!landedOnHome) {
      const $ = cheerio.load(html);
      const errMsg =
        $('#lblMsg, #lblError, .sweet-alert p, .alert-danger, span[style*="red" i]')
          .first()
          .text()
          .trim() ||
        'Invalid Password or Captcha. Please try again.';
      return res.status(401).json({ error: errMsg });
    }

    const sessionToken = encryptSession({
      uid: preauth.uid,
      cookies: loginRes.cookies,
      loggedInAt: Date.now(),
    });

    setCookieHeader(res, 'cuims_session', sessionToken, 60 * 60 * 4);
    setCookieHeader(res, 'cuims_preauth', '', 0);

    return res.status(200).json({
      ok: true,
      uid: preauth.uid,
    });
  } catch (err) {
    return res.status(502).json({
      error: 'Unable to complete login with CUIMS.',
      detail: err?.message,
    });
  }
}
