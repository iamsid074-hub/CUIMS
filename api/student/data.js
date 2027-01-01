import * as cheerio from 'cheerio';
import {
  CUIMS_BASE,
  fetchWithJar,
  decryptSession,
  parseCookiesFromReq,
  formatCookieHeader,
} from '../_cuims.js';

function isLoginRedirect(finalUrl, html) {
  return (
    /Login\.aspx|LoginNew\.aspx|Default\.aspx/i.test(finalUrl) ||
    /id=["']txtUserId["']/i.test(html) ||
    /id=["']txtLoginPassword["']/i.test(html)
  );
}

async function callWebMethod(url, bodyObj, cookies, referer) {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=UTF-8',
        'X-Requested-With': 'XMLHttpRequest',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        Cookie: formatCookieHeader(cookies),
        Referer: referer || url,
      },
      body: JSON.stringify(bodyObj || {}),
    });
    if (!res.ok) return null;
    const json = await res.json().catch(() => null);
    if (!json || json.d === undefined) return null;
    if (typeof json.d === 'string') {
      try {
        return JSON.parse(json.d);
      } catch {
        return json.d;
      }
    }
    return json.d;
  } catch {
    return null;
  }
}

function extractAttendanceParams(attHtml) {
  const $ = cheerio.load(attHtml);
  const session =
    $('select[id*="Session" i] option[selected], select option[selected]').first().attr('value') ||
    $('select[id*="Session" i] option').first().attr('value') ||
    '26272';

  let encUid = '';
  const patterns = [
    /UID\s*[:=]\s*['"]([^'"]{10,})['"]/i,
    /hfUID[^'"]*['"]\s*value=['"]([^'"]+)['"]/i,
    /['"]UID['"]\s*:\s*['"]([^'"]{10,})['"]/i,
  ];
  for (const re of patterns) {
    const m = attHtml.match(re);
    if (m && m[1]) {
      encUid = m[1];
      break;
    }
  }
  if (!encUid) {
    encUid = $('input[id*="UID" i]').first().attr('value') || '';
  }
  return { encUid, session };
}

function mapAttendanceRows(rows) {
  if (!Array.isArray(rows)) return [];
  return rows
    .filter((r) => r && (r.Code || r.Title))
    .map((r) => {
      const total = Number(r.Total_Delv ?? r.EligibilityDelivered ?? 0) || 0;
      const attended = Number(r.Total_Attd ?? r.EligibilityAttended ?? 0) || 0;
      const rawPct = r.EligibilityPercentage ?? r.TotalPercentage ?? r.Total_Perc;
      const parsedPct = parseFloat(String(rawPct ?? '').replace('%', '').trim());
      const pct = !Number.isNaN(parsedPct)
        ? Math.round(parsedPct)
        : total > 0
          ? Math.round((attended / total) * 100)
          : 0;
      return {
        code: String(r.Code || '').trim(),
        name: String(r.Title || r.name || '').trim(),
        total,
        attended,
        idl: Number(r.DutyLeave ?? 0) || 0,
        adl: Number(r.DutyLeave_ADL ?? 0) || 0,
        vdl: Number(r.DutyLeave_Others ?? r.DutyLeave_N_P ?? 0) || 0,
        medical: Number(r.MedicalLeave ?? 0) || 0,
        pct,
        status: total === 0 ? 'none' : pct >= 76 ? 'safe' : pct >= 75 ? 'borderline' : 'low',
        studentId: r.StudentId || null,
      };
    });
}

function parseAttendanceHtmlFallback(html) {
  const $ = cheerio.load(html);
  const subjects = [];
  $('table tr').each((_, tr) => {
    const tds = $(tr).find('td');
    if (tds.length >= 3) {
      const code = $(tds[0]).text().trim();
      const name = $(tds[1]).text().trim();
      if (!code || !name || /course\s*code|subject/i.test(code)) return;
      const num = (idx) => parseInt($(tds[idx]).text().trim(), 10) || 0;
      const total = tds.length >= 10 ? num(2) : 0;
      const attended = tds.length >= 10 ? num(3) : 0;
      const pctText = $(tds[tds.length >= 11 ? 10 : tds.length - 1]).text().replace('%', '').trim();
      const pct = parseFloat(pctText);
      const calcPct = !Number.isNaN(pct) ? Math.round(pct) : total > 0 ? Math.round((attended / total) * 100) : 0;
      subjects.push({
        code,
        name,
        total,
        attended,
        idl: tds.length >= 10 ? num(4) : 0,
        adl: tds.length >= 10 ? num(5) : 0,
        vdl: tds.length >= 10 ? num(6) : 0,
        medical: tds.length >= 10 ? num(7) : 0,
        pct: calcPct,
        status: calcPct >= 76 ? 'safe' : calcPct >= 75 ? 'borderline' : 'low',
      });
    }
  });
  return subjects;
}

function parseProfile(profHtml, fallbackUid, homeHtml = '', homeSubjectHtml = '') {
  const $ = cheerio.load(profHtml);
  const fields = {};

  $('table tr').each((_, el) => {
    const cells = $(el).find('td, th');
    if (cells.length >= 2) {
      for (let i = 0; i + 1 < cells.length; i += 2) {
        const k = $(cells[i]).text().replace(/[:*]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
        const v = $(cells[i + 1]).text().replace(/^:/, '').replace(/\s+/g, ' ').trim();
        if (k && v && k.length < 40 && !fields[k]) fields[k] = v;
      }
    }
  });

  $('label, strong, b, span, p, div').each((_, el) => {
    if ($(el).children().length > 2) return;
    const raw = $(el).text().replace(/\s+/g, ' ').trim();
    const k = raw.replace(/[:*]/g, '').trim().toLowerCase();
    const known = [
      'uid', 'name', "father's name", 'mother name', 'religion', 'd.o.b.', 'dob',
      'admission year', 'university', 'current semester', 'blood group',
      'current section', 'program code', 'student status', 'cast', 'address',
    ];
    if (!known.includes(k)) return;
    const nextEl = $(el).next();
    const siblingVal = nextEl.length ? nextEl.text().replace(/^:/, '').replace(/\s+/g, ' ').trim() : '';
    const parentNext = $(el).parent().next().text().replace(/^:/, '').replace(/\s+/g, ' ').trim();
    const val = siblingVal || parentNext;
    if (val && val.toLowerCase() !== k && !fields[k]) fields[k] = val;
  });

  const byId = (pat) => $(`[id*="${pat}" i]`).first().text().replace(/^:/, '').replace(/\s+/g, ' ').trim();

  let headerName = '';
  if (homeHtml) {
    const $h = cheerio.load(homeHtml);
    const h6 = $h('.user-profile-link h6').first().clone();
    h6.find('small').remove();
    headerName = h6.text().replace(/\s+/g, ' ').trim();
  }

  let homeProgram = '';
  if (homeSubjectHtml) {
    const $s = cheerio.load(homeSubjectHtml);
    homeProgram = $s('.div-program').first().text().replace(/\s+/g, ' ').trim();
  }

  const contacts = [];
  const qualifications = [];
  const facilities = [];
  const suspensions = [];

  $('h4').each((_, h4) => {
    const heading = $(h4).text().trim().toLowerCase();
    const container = $(h4).parent();
    const tbl = container.find('table').first().length
      ? container.find('table').first()
      : $(h4).nextAll('table').first();

    if (heading.includes('contact')) {
      tbl.find('tr').each((__, tr) => {
        const tds = $(tr).find('td');
        if (tds.length >= 5) {
          const role = $(tds[0]).text().trim();
          const phone = $(tds[3]).text().trim() || $(tds[1]).text().trim() || '—';
          const email = $(tds[4]).text().trim() || '—';
          if (role && !/contact type/i.test(role)) {
            contacts.push({ role, phone, email });
          }
        }
      });
    } else if (heading.includes('qualification')) {
      tbl.find('tr').each((__, tr) => {
        const tds = $(tr).find('td');
        if (tds.length >= 2) {
          const level = $(tds[0]).text().trim();
          const board = $(tds[1]).text().trim();
          const score = tds[2] ? $(tds[2]).text().trim() : '';
          if (level && !/qualification|exam/i.test(level)) {
            qualifications.push({ level, board, score });
          }
        }
      });
    } else if (heading.includes('facilit')) {
      tbl.find('tr').each((__, tr) => {
        const tds = $(tr).find('td');
        if (tds.length >= 1) {
          const name = $(tds[0]).text().trim();
          const status = tds[1] ? $(tds[1]).text().trim() : 'Active';
          if (name && !/facility|sr\.?\s*no/i.test(name)) {
            facilities.push({ name, status });
          }
        }
      });
    } else if (heading.includes('suspension')) {
      tbl.find('tr').each((__, tr) => {
        const tds = $(tr).find('td');
        if (tds.length >= 1) {
          const text = $(tr).text().replace(/\s+/g, ' ').trim();
          if (text) suspensions.push(text);
        }
      });
    }
  });

  const fullName =
    fields['name'] ||
    byId('lblStudentName') ||
    byId('lblName') ||
    headerName ||
    fallbackUid;

  const firstName = fullName.split(/\s+/)[0] || fullName;
  const parts = fullName.split(/\s+/).filter(Boolean);
  const initials =
    parts.length >= 2
      ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
      : fullName.slice(0, 2).toUpperCase();

  const semRaw = fields['current semester'] || byId('lblSem');
  const progCode = fields['program code'] || byId('lblProgCode') || byId('lblProgram') || '—';

  return {
    name: firstName,
    fullName,
    initials,
    uid: fields['uid'] || byId('lblUID') || fallbackUid,
    semester: semRaw ? (String(semRaw).toLowerCase().includes('sem') ? semRaw : `Semester ${semRaw}`) : 'Current Semester',
    program: homeProgram || progCode || 'Chandigarh University',
    fatherName: fields["father's name"] || byId('lblFather') || '—',
    motherName: fields['mother name'] || byId('lblMother') || '—',
    dob: fields['d.o.b.'] || fields['dob'] || byId('lblDOB') || '—',
    bloodGroup: fields['blood group'] || byId('lblBlood') || '—',
    admissionYear: fields['admission year'] || byId('lblAdmYear') || '—',
    section: fields['current section'] || byId('lblSection') || '—',
    programCode: progCode,
    status: fields['student status'] || byId('lblStatus') || 'Active',
    address: fields['address'] || byId('lblAddress') || 'CU Campus, Gharuan, Mohali, Punjab',
    contacts,
    qualifications,
    facilities,
    suspensions,
  };
}

function toMinutes(timeStr) {
  const m = timeStr.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
  if (!m) return 540;
  let h = parseInt(m[1], 10);
  const min = parseInt(m[2], 10);
  const ampm = (m[3] || '').toUpperCase();
  if (ampm === 'PM' && h < 12) h += 12;
  if (ampm === 'AM' && h === 12) h = 0;
  if (!ampm && h < 8) h += 12;
  return h * 60 + min;
}

function parseTimetable(ttHtml) {
  const $ = cheerio.load(ttHtml);
  const titleMap = {};
  $('table').each((_, tbl) => {
    const ths = $(tbl).find('th').text().toLowerCase();
    if (ths.includes('course code') && ths.includes('title')) {
      $(tbl).find('tr').each((__, tr) => {
        const tds = $(tr).find('td');
        if (tds.length >= 2) {
          const code = $(tds[0]).text().trim();
          const title = $(tds[1]).text().trim();
          if (code && title) titleMap[code] = title;
        }
      });
    }
  });

  const slots = [];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  $('table tr').each((_, tr) => {
    const tds = $(tr).find('td');
    if (tds.length >= 7) {
      const timing = $(tds[0]).text().replace(/\s+/g, ' ').trim();
      if (!/\d{1,2}:\d{2}/.test(timing)) return;
      const [startPart, endPart] = timing.split('-').map((s) => s.trim());
      const startMin = toMinutes(startPart || '09:30 AM');
      const endMin = endPart ? toMinutes(endPart) : startMin + 50;

      days.forEach((day, idx) => {
        if (idx + 1 >= tds.length) return;
        const cell = $(tds[idx + 1]).text().replace(/\s+/g, ' ').trim();
        if (cell && cell !== '-' && cell !== '—' && cell.length > 2) {
          const codeMatch = cell.match(/^([A-Z0-9-]+)/i);
          const code = codeMatch ? codeMatch[1] : 'CLASS';
          const facMatch = cell.match(/By\s+([^(]+?)(?:\(|at|$)/i);
          const roomMatch = cell.match(/at\s+([A-Z0-9-]+)/i);
          const typeMatch = cell.match(/:(L|T|P):/i);
          const type = typeMatch?.[1] === 'P' ? 'Practical' : typeMatch?.[1] === 'T' ? 'Tutorial' : 'Lecture';
          slots.push({
            day,
            time: timing,
            startMin,
            endMin,
            code,
            name: titleMap[code] || code,
            faculty: facMatch ? facMatch[1].trim() : 'CU Faculty',
            room: roomMatch ? roomMatch[1].trim() : 'Campus',
            type,
            raw: cell,
          });
        }
      });
    }
  });
  return slots;
}

function parseCourses(courseHtml) {
  const $ = cheerio.load(courseHtml);
  const courses = [];
  $('table tr').each((_, tr) => {
    const tds = $(tr).find('td');
    if (tds.length >= 4) {
      const code = $(tds[0]).text().trim();
      const name = $(tds[1]).text().trim();
      const section = $(tds[2]).text().trim();
      const type = $(tds[3]).text().trim();
      const planCell = tds[4] ? $(tds[4]) : null;
      const hasPdf = planCell ? /download|pdf/i.test(planCell.text()) : false;
      const planHref = planCell ? planCell.find('a').attr('href') || null : null;
      if (!code || !name || /course\s*code/i.test(code)) return;
      courses.push({
        code,
        name,
        section: section || '—',
        type: type || 'Theory',
        hasPdf,
        planHref: planHref && !planHref.startsWith('javascript') ? new URL(planHref, CUIMS_BASE).toString() : null,
      });
    }
  });
  return courses;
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

function parseResult(resultHtml) {
  const $ = cheerio.load(resultHtml);
  const cgpaText = $('[id*="cgpa" i], span:contains("CGPA")').first().text();
  const cgpaMatch = cgpaText.match(/(\d+(?:\.\d+)?)/);
  const cgpa = cgpaMatch ? cgpaMatch[1] : null;
  const subjects = [];
  $('table tr').each((_, tr) => {
    const tds = $(tr).find('td');
    if (tds.length >= 4) {
      const code = $(tds[0]).text().trim();
      const name = $(tds[1]).text().trim();
      const credits = $(tds[2]).text().trim();
      const grade = $(tds[3]).text().trim();
      if (!code || /subject\s*code|course\s*code/i.test(code)) return;
      subjects.push({ code, name, credits, grade });
    }
  });
  return { cgpa, subjects };
}

function parseAnnouncementsHtml(rawHtml) {
  if (!rawHtml || typeof rawHtml !== 'string') return [];
  const $ = cheerio.load(rawHtml);
  const items = [];
  $('li, .announcement-item, .card, tr, p').each((idx, el) => {
    const text = $(el).text().replace(/\s+/g, ' ').trim();
    if (text && text.length > 15 && text.length < 400 && items.length < 15) {
      items.push({
        id: `ann-${idx}`,
        category: 'Academics',
        title: text.slice(0, 90) + (text.length > 90 ? '...' : ''),
        date: 'CUIMS Notice',
        body: text,
      });
    }
  });
  return items;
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

    const scope = String(req.query?.scope || 'all');
    const attUrl = `${CUIMS_BASE}/frmStudentCourseWiseAttendanceSummary.aspx?type=etgkYfqBdH1fSfc255iYGw==`;

    if (scope === 'core') {
      const [homePage, attPage, ttPage] = await Promise.all([
        fetchWithJar(`${CUIMS_BASE}/StudentHome.aspx`, { method: 'GET' }, session.cookies),
        fetchWithJar(attUrl, { method: 'GET' }, session.cookies),
        fetchWithJar(`${CUIMS_BASE}/frmMyTimeTable.aspx`, { method: 'GET' }, session.cookies),
      ]);

      const homeHtml = await homePage.res.text();
      if (isLoginRedirect(homePage.finalUrl, homeHtml)) {
        return res.status(401).json({ error: 'SESSION_EXPIRED' });
      }

      const [attHtml, ttHtml] = await Promise.all([attPage.res.text(), ttPage.res.text()]);
      const { encUid, session: sessCode } = extractAttendanceParams(attHtml);
      let attendance = [];
      let studentId = null;

      const [reportData, homeSubjHtml] = await Promise.all([
        encUid
          ? callWebMethod(
              `${CUIMS_BASE}/frmStudentCourseWiseAttendanceSummary.aspx/GetReport`,
              { UID: encUid, Session: sessCode },
              attPage.cookies,
              attPage.finalUrl
            )
          : Promise.resolve(null),
        callWebMethod(`${CUIMS_BASE}/StudentHome.aspx/DisplaySubjectDetails`, {}, homePage.cookies, homePage.finalUrl),
      ]);

      if (reportData) {
        attendance = mapAttendanceRows(reportData);
        studentId = attendance.find((a) => a.studentId)?.studentId || null;
      }
      if (attendance.length === 0 && typeof homeSubjHtml === 'string') {
        attendance = parseAttendanceHtmlFallback(homeSubjHtml);
      }

      const student = parseProfile('', session.uid, homeHtml, typeof homeSubjHtml === 'string' ? homeSubjHtml : '');
      const timetable = parseTimetable(ttHtml);

      return res.status(200).json({
        ok: true,
        live: true,
        scope: 'core',
        student,
        studentId,
        attendance,
        timetable,
      });
    }

    const [homePage, profPage, attPage, ttPage, coursePage, dsPage, resPage, pracPage, accPage] =
      await Promise.all([
        fetchWithJar(`${CUIMS_BASE}/StudentHome.aspx`, { method: 'GET' }, session.cookies),
        fetchWithJar(`${CUIMS_BASE}/frmStudentProfile.aspx`, { method: 'GET' }, session.cookies),
        fetchWithJar(attUrl, { method: 'GET' }, session.cookies),
        fetchWithJar(`${CUIMS_BASE}/frmMyTimeTable.aspx`, { method: 'GET' }, session.cookies),
        fetchWithJar(`${CUIMS_BASE}/frmMyCourse.aspx`, { method: 'GET' }, session.cookies),
        fetchWithJar(`${CUIMS_BASE}/frmStudentDatesheet.aspx`, { method: 'GET' }, session.cookies),
        fetchWithJar(`${CUIMS_BASE}/result.aspx`, { method: 'GET' }, session.cookies),
        fetchWithJar(`${CUIMS_BASE}/frmStudentPracticleDateSheet.aspx`, { method: 'GET' }, session.cookies),
        fetchWithJar(`${CUIMS_BASE}/frmAccountStudentDetails.aspx`, { method: 'GET' }, session.cookies),
      ]);

    const profHtml = await profPage.res.text();
    if (isLoginRedirect(profPage.finalUrl, profHtml)) {
      return res.status(401).json({ error: 'SESSION_EXPIRED' });
    }

    const [homeHtml, attHtml, ttHtml, courseHtml, dsHtml, resHtml, pracHtml, accHtml] = await Promise.all([
      homePage.res.text(),
      attPage.res.text(),
      ttPage.res.text(),
      coursePage.res.text(),
      dsPage.res.text(),
      resPage.res.text(),
      pracPage.res.text(),
      accPage.res.text(),
    ]);

    const { encUid, session: sessCode } = extractAttendanceParams(attHtml);
    let attendance = [];
    let studentId = null;

    if (encUid) {
      const reportData = await callWebMethod(
        `${CUIMS_BASE}/frmStudentCourseWiseAttendanceSummary.aspx/GetReport`,
        { UID: encUid, Session: sessCode },
        attPage.cookies,
        attPage.finalUrl
      );
      attendance = mapAttendanceRows(reportData);
      studentId = attendance.find((a) => a.studentId)?.studentId || null;
    }

    const [homeSubjHtml, annRaw, msgRaw] = await Promise.all([
      callWebMethod(`${CUIMS_BASE}/StudentHome.aspx/DisplaySubjectDetails`, {}, homePage.cookies, homePage.finalUrl),
      callWebMethod(`${CUIMS_BASE}/StudentHome.aspx/DisplayAnnouncements`, {}, homePage.cookies, homePage.finalUrl),
      callWebMethod(`${CUIMS_BASE}/StudentHome.aspx/DisplayStudentMyMessages`, {}, homePage.cookies, homePage.finalUrl),
    ]);

    if (attendance.length === 0 && typeof homeSubjHtml === 'string') {
      attendance = parseAttendanceHtmlFallback(homeSubjHtml);
    }

    let mentor = null;
    if (studentId) {
      try {
        const mRes = await fetch(
          `https://uimsapi.cuchd.in/api/homepage/StudentMentorDetailView?StudentId=${encodeURIComponent(studentId)}`
        );
        if (mRes.ok) {
          const mJson = await mRes.json();
          const m = Array.isArray(mJson) ? mJson[0] : mJson;
          if (m && (m.Name || m.MentorName || m.FacultyName)) {
            mentor = {
              name: m.Name || m.MentorName || m.FacultyName,
              empId: m.ECode || m.EmpCode || m.EmpId || 'CU',
              email: m.Email || m.EmailId || 'mentor@cumail.in',
            };
          }
        }
      } catch {
        // Mentor API optional
      }
    }

    const student = parseProfile(
      profHtml,
      session.uid,
      homeHtml,
      typeof homeSubjHtml === 'string' ? homeSubjHtml : ''
    );
    if (mentor) student.mentor = mentor;

    const timetable = parseTimetable(ttHtml);
    const courses = parseCourses(courseHtml);
    const datesheet = parseDatesheet(dsHtml);
    const practicalDatesheet = parseDatesheet(pracHtml);
    const results = parseResult(resHtml);
    const announcements = parseAnnouncementsHtml(annRaw);
    const messages = parseAnnouncementsHtml(msgRaw);

    const $acc = cheerio.load(accHtml);
    const pendingText = $acc('[id*="Pending" i], [id*="Balance" i], [id*="Due" i]').first().text().trim();
    const accounts = {
      pendingDues: pendingText || '₹0',
      feeStatus: /pending|due/i.test(pendingText) && !/0/.test(pendingText) ? 'Pending' : 'Paid / Verified',
    };

    return res.status(200).json({
      ok: true,
      live: true,
      student,
      attendance,
      timetable,
      courses,
      datesheet,
      practicalDatesheet,
      results,
      announcements,
      messages,
      accounts,
      meta: {
        hasEncUid: Boolean(encUid),
        attRows: attendance.length,
        ttSlots: timetable.length,
        courseRows: courses.length,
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
