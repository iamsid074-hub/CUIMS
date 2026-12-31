import { setCookieHeader } from '../_cuims.js';

export default async function handler(req, res) {
  setCookieHeader(res, 'cuims_session', '', 0);
  setCookieHeader(res, 'cuims_preauth', '', 0);
  return res.status(200).json({ ok: true });
}
