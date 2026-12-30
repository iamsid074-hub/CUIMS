export const STUDENT = {
  name: 'Anshu',
  fullName: 'Anshu Kumar',
  uid: '25BCY70199',
  program: 'B.E. (Hons.) Computer Science & Engineering',
  semester: 'Semester 4',
  batch: '26272',
  mentor: {
    name: 'Ankit Kumar Dubey',
    empId: 'E19315',
    email: 'ankit.e19315@cumail.in',
  },
};

export const TODAY_CLASSES = [
  {
    id: 1,
    subject: 'Operating System',
    code: '25CSH-276',
    time: '10:20 – 11:10 AM',
    type: 'Lecture',
    room: 'Block-D3-507',
    faculty: 'Mandeep Singh (E13402)',
    status: 'Up Next',
  },
  {
    id: 2,
    subject: 'Computer Networks',
    code: '25CSH-282',
    time: '11:20 – 12:10 PM',
    type: 'Lecture',
    room: 'Block-D3-405',
    faculty: 'Ankit Kumar Dubey (E19315)',
    status: 'Scheduled',
  },
  {
    id: 3,
    subject: 'Fundamental of Cybersecurity',
    code: '25CSH-290',
    time: '12:10 – 01:00 PM',
    type: 'Lecture',
    room: 'Block-D3-401',
    faculty: 'Shweta (E12791)',
    status: 'Scheduled',
  },
  {
    id: 4,
    subject: 'Soft Skills – II',
    code: '25TDT-214',
    time: '01:55 – 02:45 PM',
    type: 'Practical',
    room: 'Block-D2-317',
    faculty: 'Jaspreet Kaur (E21006)',
    status: 'Scheduled',
  },
  {
    id: 5,
    subject: 'Soft Skills – II',
    code: '25TDT-214',
    time: '02:45 – 03:35 PM',
    type: 'Practical',
    room: 'Block-D2-317',
    faculty: 'Jaspreet Kaur (E21006)',
    status: 'Scheduled',
  },
  {
    id: 6,
    subject: 'Advanced Data Structures Lab',
    code: '25CSH-232',
    time: '03:45 – 04:35 PM',
    type: 'Practical',
    room: 'Block-D2-204',
    faculty: 'Mandeep Singh (E13402)',
    status: 'Scheduled',
  },
];

export const SUBJECTS_ATTENDANCE = [
  { code: '25CSH-276', name: 'Operating System', attended: 18, total: 22, status: 'On track' },
  { code: '25CSH-282', name: 'Computer Networks', attended: 15, total: 20, status: 'Borderline' },
  { code: '25CSH-290', name: 'Fundamental of Cybersecurity', attended: 12, total: 18, status: 'Short' },
  { code: '25CSH-232', name: 'Advanced Data Structures', attended: 20, total: 22, status: 'On track' },
  { code: '25TDT-214', name: 'Soft Skills – II', attended: 14, total: 16, status: 'On track' },
  { code: '25UCT-296', name: 'Universal Human Values & Ethics', attended: 0, total: 0, status: 'No classes' },
];

export const DATESHEET_EXAMS = [
  {
    code: '25CSH-232',
    name: 'Advanced Data Structures',
    date: '01 Dec 2026',
    time: '13:30',
    type: 'Regular',
    slot: '14',
    newSlot: '0',
    venue: 'Block D2',
  },
  {
    code: '25UCT-296',
    name: 'Universal Human Values, Ethics and Life Skills-2',
    date: '03 Dec 2026',
    time: '13:30',
    type: 'Regular',
    slot: '16',
    newSlot: '0',
    venue: 'Block D2',
  },
  {
    code: '25RST-231',
    name: 'Critical Enquiry and Research Methodology',
    date: '07 Dec 2026',
    time: '09:30',
    type: 'Regular',
    slot: '08',
    newSlot: '0',
    venue: 'Block B1',
  },
  {
    code: '25TDT-212',
    name: 'Aptitude – I',
    date: '09 Dec 2026',
    time: '09:30',
    type: 'Regular',
    slot: '11',
    newSlot: '0',
    venue: 'Block D3',
  },
  {
    code: '25UCT-297',
    name: 'Gender Equity and Empowerment',
    date: '10 Dec 2026',
    time: '13:30',
    type: 'Regular',
    slot: '19',
    newSlot: '0',
    venue: 'Block D2',
  },
];

export const ANNOUNCEMENTS = [
  {
    id: 1,
    category: 'Academics',
    isNew: true,
    title: 'Willingness to Participate in Student Q&A of Corporate Advisory Board',
    summary:
      'DCPD Event Notice No-390: Willingness to participate in student Q&A of Corporate Advisory Board Meeting 2027.',
    author: 'Charanjeet Singh',
    dept: 'DCPD',
    date: '29 Dec 2026, 09:35',
  },
  {
    id: 2,
    category: 'Academics',
    isNew: true,
    title: 'DCPD Winter Term — Soft Skills Viva Plan | December 2026',
    summary:
      'With reference to the Winter Term examination, please find attached the UID-wise schedule for Soft Skills Viva.',
    author: 'Charanjeet Singh',
    dept: 'DCPD',
    date: '28 Dec 2026, 12:25',
  },
  {
    id: 3,
    category: 'Accounts',
    isNew: true,
    title: 'AY26-27 DCPD BE Batch 2028 PO Debar List-9 Reminder-1',
    summary:
      'Ref. No: CCU/DCPD/2026-27/O_261226-1011 — Final reminder for listed CSE-AI students to clear pending compliance.',
    author: 'Rahul Kumar',
    dept: 'DCPD',
    date: '28 Dec 2026, 07:51',
  },
  {
    id: 4,
    category: 'Events',
    isNew: false,
    title: '9th TPP CR Meeting BE-CSE & IT Batch 2028 PO',
    summary:
      'Mandatory CR coordination meeting scheduled for all BE-CSE & IT sections regarding upcoming placement prep.',
    author: 'Rahul Kumar',
    dept: 'DCPD',
    date: '28 Dec 2026, 07:24',
  },
];

export const MESSAGES = [
  {
    id: 1,
    title: 'Pending Documents Submission',
    body: 'The status of your pending documents is updated. You are required to submit the originals in Block-1 (Room No. 208 for General category, Room No. 204 for Scholarship students).',
    time: 'Today, 10:15 AM',
    unread: true,
    tag: 'Action Required',
  },
];

export const QUERIES = [
  {
    id: 'SW-489814',
    date: '24 Apr 2026, 10:42 PM',
    type: 'Hostels',
    status: 'Closed',
    needsRating: true,
    subject: 'In front of room 222 — duct isn’t providing cool air, please inspect the AC vent.',
    reply: 'Technician inspected the ducting unit on Floor 2 and replaced the damper valve. Marked resolved.',
  },
  {
    id: 'SW-474304',
    date: '02 Oct 2025, 9:38 PM',
    type: 'Hostels',
    status: 'Closed',
    needsRating: false,
    subject: 'Both ceiling fans in room are not working and dust is coming through the duct.',
    reply: 'Both fans serviced and duct filter cleaned by hostel maintenance.',
  },
];
