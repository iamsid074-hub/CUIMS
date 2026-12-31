import * as cheerio from 'cheerio';
import {
  CUIMS_BASE,
  fetchWithJar,
  encryptSession,
  setCookieHeader,
} from '../_cuims.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { uid } = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const cleanUid = String(uid || '').trim();
    if (!cleanUid) {
      return res.status(400).json({ error: 'Please enter your CUIMS User ID.' });
    }

    // 1. Load initial CUIMS login page
    const step1Get = await fetchWithJar(CUIMS_BASE, { method: 'GET' });
    const html1 = await step1Get.res.text();
    const $1 = cheerio.load(html1);

    const form1 = new URLSearchParams();
    $1('input[type="hidden"]').each((_, el) => {
      const name = $1(el).attr('name');
      if (name) form1.set(name, $1(el).attr('value') || '');
    });
    form1.set('txtUserId', cleanUid);
    form1.set('btnNext', 'NEXT');

    // 2. Submit User ID to advance to Step 2 (Password + Captcha)
    const step1Post = await fetchWithJar(
      step1Get.finalUrl,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Referer: step1Get.finalUrl,
        },
        body: form1.toString(),
      },
      step1Get.cookies
    );

    const html2 = await step1Post.res.text();
    const $2 = cheerio.load(html2);

    // Extract Step 2 hidden fields & dynamic input names
    const hiddenFields = {};
    $2('input[type="hidden"]').each((_, el) => {
      const name = $2(el).attr('name');
      if (name) hiddenFields[name] = $2(el).attr('value') || '';
    });

    const passInput = $2('input[type="password"]').first();
    const passField = passInput.attr('name') || 'txtLoginPassword';

    // Detect captcha input & image
    const captchaInput = $2('input[id*="captcha" i], input[name*="captcha" i], input[placeholder*="captcha" i]').first();
    const captchaField = captchaInput.attr('name') || 'txtcaptcha';

    const submitBtn = $2('input[type="submit"][value*="LOGIN" i], input[type="submit"][id*="Login" i], input[type="submit"]').first();
    const submitField = submitBtn.attr('name') || 'btnLogin';
    const submitValue = submitBtn.attr('value') || 'LOGIN';

    const captchaImg = $2('img[id*="captcha" i], img[src*="captcha" i]').first();
    let captchaDataUrl = null;
    let cookies = step1Post.cookies;

    const captchaSrc = captchaImg.attr('src');
    if (captchaSrc) {
      const captchaUrl = new URL(captchaSrc, step1Post.finalUrl).toString();
      const capRes = await fetchWithJar(captchaUrl, { method: 'GET', headers: { Referer: step1Post.finalUrl } }, cookies);
      cookies = capRes.cookies;
      const buf = Buffer.from(await capRes.res.arrayBuffer());
      const mime = capRes.res.headers.get('content-type') || 'image/png';
      captchaDataUrl = `data:${mime};base64,${buf.toString('base64')}`;
    }

    if (!passInput.length) {
      // Check if CUIMS rejected the User ID on Step 1
      const errText = $2('.alert, #lblMsg, #lblError, span[style*="red" i]').first().text().trim();
      return res.status(400).json({
        error: errText || 'Could not advance to password step. Please check your User ID.',
      });
    }

    const rawAction = $2('form').attr('action');
    const loginUrl = rawAction ? new URL(rawAction, step1Post.finalUrl).toString() : step1Post.finalUrl;

    const preauthToken = encryptSession({
      uid: cleanUid,
      cookies,
      loginUrl,
      hiddenFields,
      passField,
      captchaField,
      submitField,
      submitValue,
    });

    return res.status(200).json({
      ok: true,
      uid: cleanUid,
      hasCaptcha: Boolean(captchaDataUrl),
      captchaDataUrl,
      preauthToken,
    });
  } catch (err) {
    return res.status(502).json({
      error: 'Unable to reach CUIMS server right now. Try again or use Demo Mode.',
      detail: err?.message,
    });
  }
}
