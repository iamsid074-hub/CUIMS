import * as cheerio from 'cheerio';
import {
  CUIMS_BASE,
  fetchWithJar,
  decryptSession,
  parseCookiesFromReq,
} from '../_cuims.js';

function isLoginRedirect(finalUrl, html) {
  return (
    /LoginNew\.aspx|Default\.aspx/i.test(finalUrl) ||
    /id=["']txtUserId["']/i.test(html) ||
    /id=["']txtLoginPassword["']/i.test(html)
  );
}

function parseAttendance(html) {
  const $ = cheerio.load(html);
  const subjects = [];
  $('table tr').each((_, tr) => {
    const tds = $(tr).find('td');
    if (tds.length >= 10) {
      const code = $(tds[0]).text().trim();
      const name = $(tds[1]).text().trim();
      if (!code || !name || /course\s*code/i.test(code)) return;
      const num = (idx) => parseInt($(tds[idx]).text().trim(), 10) || 0;
      const total = num(2);
      const attended = num(3);
      const idl = num(4);
      const adl = num(5);
      const vdl = num(6);
      const medical = num(7);
      const pctText = $(tds[10] || tds[9]).text().replace('%', '').trim();
      const pct = parseFloat(pctText);
      const calcPct = !Number.isNaN(pct)
        ? Math.round(pct)
        : total > 0
          ? Math.round((attended / total) * 100)
          : 0;
      subjects.push({
        code,
        name,
        total,
        attended,
        idl,
        adl,
        vdl,
        medical,
        pct: calcPct,
        status: calcPct >= 76 ? 'safe' : calcPct >= 75 ? 'borderline' : 'low',
      });
    }
  });
  return subjects;
}

function parseProfile(html, fallbackUid, homeHtml = '') {
  const $ = cheerio.load(html);
  const fields = {};

  // 1. Table key-value pairs
  $('table tr').each((_, el) => {
    const tds = $(el).find('td, th');
    if (tds.length >= 2) {
      for (let i = 0; i + 1 < tds.length; i += 2) {
        const k = $(tds[i]).text().replace(/[:*]/g, '').trim();
        const v = $(tds[i + 1]).text().replace(/^:/, '').trim();
        if (k && v && k.length < 40) fields[k.toLowerCase()] = v;
      }
    }
  });

  // 2. Label / Span / Strong grid pairs (common in ASP.NET Bootstrap profiles)
  $('label, strong, b, .control-label').each((_, el) => {
    const k = $(el).text().replace(/[:*]/g, '').trim().toLowerCase();
    if (!k || k.length > 40) return;
    const nextVal = $(el).next('span, div, p').text().replace(/^:/, '').trim()
      || $(el).parent().next().text().replace(/^:/, '').trim();
    if (nextVal && !fields[k]) fields[k] = nextVal;
  });

  // 3. Direct ASP.NET lbl* IDs
  const byId = (pat) => $(`[id*="${pat}" i]`).first().text().replace(/^:/, '').trim();
  const fullName =
    fields['name'] ||
    byId('lblStudentName') ||
    byId('lblName') ||
    fallbackUid;
  const firstName = fullName.split(/\s+/)[0] || fullName;
  const parts = fullName.split(/\s+/).filter(Boolean);
  const initials =
    parts.length >= 2
      ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
      : fullName.slice(0, 2).toUpperCase();

  return {
    name: firstName,
    fullName,
    initials,
    uid: fields['uid'] || byId('lblUID') || fallbackUid,
    semester: fields['current semester'] || byId('lblSem')
      ? `Semester ${fields['current semester'] || byId('lblSem')}`
      : 'Current Semester',
    program: fields['program code'] || byId('lblProgram') || 'Chandigarh University',
    fatherName: fields["father's name"] || byId('lblFather') || '—',
    motherName: fields['mother name'] || byId('lblMother') || '—',
    dob: fields['d.o.b.'] || fields['dob'] || byId('lblDOB') || '—',
    bloodGroup: fields['blood group'] || byId('lblBlood') || '—',
    admissionYear: fields['admission year'] || byId('lblAdmYear') || '—',
    section: fields['current section'] || byId('lblSection') || '—',
    programCode: fields['program code'] || byId('lblProgCode') || '—',
    status: fields['student status'] || byId('lblStatus') || 'Active',
    address: fields['address'] || byId('lblAddress') || 'CU Campus, Gharuan, Mohali, Punjab',
  };
}

function parseTimetable(html) {
  const $ = cheerio.load(html);
  const slots = [];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  $('table tr').each((_, tr) => {
    const tds = $(tr).find('td');
    if (tds.length >= 7) {
      const timing = $(tds[0]).text().trim();
      if (!/\d{1,2}:\d{2}/.test(timing)) return;
      days.forEach((day, idx) => {
        const cell = $(tds[idx + 1]).text().replace(/\s+/g, ' ').trim();
        if (cell && cell !== '-' && cell !== '—') {
          const codeMatch = cell.match(/^([A-Z0-9-]+)/);
          const roomMatch = cell.match(/at\s+([A-Z0-9-]+)/i);
          slots.push({
            day,
            time: timing,
            code: codeMatch ? codeMatch[1] : 'CLASS',
            name: cell,
            room: roomMatch ? roomMatch[1] : 'Campus',
          });
        }
      });
    }
  });
  return slots;
}

function parseDatesheet(html) {
  const $ = cheerio.load(html);
  const exams = [];
  $('table tr').each((_, tr) => {
    const tds = $(tr).find('td');
    if (tds.length >= 9) {
      const type = $(tds[0]).text().trim();
      const code = $(tds[2]).text().trim();
      const name = $(tds[3]).text().trim();
      const slotNo = $(tds[4]).text().trim();
      const newSlotNo = $(tds[6]).text().trim();
      const date = $(tds[7]).text().trim();
      const time = $(tds[8]).text().trim();
      const venue = $(tds[9]).text().trim();
      if (!code || /course\s*code/i.test(code)) return;
      exams.push({ type, code, name, slotNo, newSlotNo, date, time, venue });
    }
  });
  return exams;
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const reqCookies = parseCookiesFromReq(req);
    const session = decryptSession(reqCookies.cuims_session);
    if (!session?.cookies) {
      return res.status(401).json({ error: 'NOT_AUTHENTICATED' });
    }

    const pages = await Promise.all([
      fetchWithJar(`${CUIMS_BASE}/frmStudentProfile.aspx`, { method: 'GET' }, session.cookies),
      fetchWithJar(
        `${CUIMS_BASE}/frmStudentCourseWiseAttendanceSummary.aspx?type=etgkYfqBdH1fSfc255iYGw==`,
        { method: 'GET' },
        session.cookies
      ),
      fetchWithJar(`${CUIMS_BASE}/frmMyTimeTable.aspx`, { method: 'GET' }, session.cookies),
      fetchWithJar(`${CUIMS_BASE}/frmStudentDatesheet.aspx`, { method: 'GET' }, session.cookies),
    ]);

    const [profPage, attPage, ttPage, dsPage] = pages;
    const profHtml = await profPage.res.text();
    if (isLoginRedirect(profPage.finalUrl, profHtml)) {
      return res.status(401).json({ error: 'SESSION_EXPIRED' });
    }

    const [attHtml, ttHtml, dsHtml] = await Promise.all([
      attPage.res.text(),
      ttPage.res.text(),
      dsPage.res.text(),
    ]);

    const attendance = parseAttendance(attHtml);
    const timetable = parseTimetable(ttHtml);
    const datesheet = parseDatesheet(dsHtml);

    return res.status(200).json({
      ok: true,
      live: true,
      student: parseProfile(profHtml, session.uid),
      attendance,
      timetable,
      datesheet,
      meta: {
        profFinalUrl: profPage.finalUrl,
        attRows: attendance.length,
        ttSlots: timetable.length,
        dsRows: datesheet.length,
      },
    });
  } catch (err) {
    return res.status(502).json({
      error: 'Failed to fetch live CUIMS data.',
      detail: err?.message,
    });
  }
}
