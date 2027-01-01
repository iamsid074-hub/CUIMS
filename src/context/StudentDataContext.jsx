import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  STUDENT as MOCK_STUDENT,
  SUBJECTS_ATTENDANCE as MOCK_ATTENDANCE,
  TODAY_CLASSES as MOCK_TIMETABLE,
  DATESHEET_EXAMS as MOCK_DATESHEET,
  ANNOUNCEMENTS as MOCK_ANNOUNCEMENTS,
  MESSAGES as MOCK_MESSAGES,
} from '../data/mockData';

const StudentDataContext = createContext({
  isLive: false,
  loading: false,
  student: MOCK_STUDENT,
  attendance: MOCK_ATTENDANCE,
  timetable: MOCK_TIMETABLE,
  courses: [],
  datesheet: MOCK_DATESHEET,
  practicalDatesheet: [],
  results: { cgpa: null, subjects: [] },
  announcements: MOCK_ANNOUNCEMENTS,
  messages: MOCK_MESSAGES,
  loadLiveStudentData: async () => false,
  resetToDemo: () => {},
});

export function StudentDataProvider({ children }) {
  const [isLive, setIsLive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [student, setStudent] = useState(MOCK_STUDENT);
  const [attendance, setAttendance] = useState(MOCK_ATTENDANCE);
  const [timetable, setTimetable] = useState(MOCK_TIMETABLE);
  const [courses, setCourses] = useState([]);
  const [datesheet, setDatesheet] = useState(MOCK_DATESHEET);
  const [practicalDatesheet, setPracticalDatesheet] = useState([]);
  const [results, setResults] = useState({ cgpa: null, subjects: [] });
  const [announcements, setAnnouncements] = useState(MOCK_ANNOUNCEMENTS);
  const [messages, setMessages] = useState(MOCK_MESSAGES);

  const loadLiveStudentData = useCallback(async () => {
    setLoading(true);
    try {
      // Phase 1: Fast Core (Home, Attendance, Timetable) so Home opens in ~1.5s
      const coreRes = await fetch('/api/student/data?scope=core', { credentials: 'include' });
      if (!coreRes.ok) {
        setLoading(false);
        return false;
      }
      const core = await coreRes.json();
      if (core?.ok) {
        if (core.student) {
          setStudent((prev) => ({
            ...MOCK_STUDENT,
            ...core.student,
            mentor: core.student.mentor || {
              name: 'Mentor Assigned on CUIMS',
              empId: 'CU',
              email: 'studentcare@cumail.in',
            },
          }));
        }
        setAttendance(Array.isArray(core.attendance) ? core.attendance : []);
        setTimetable(Array.isArray(core.timetable) ? core.timetable : []);
        setIsLive(true);
        setLoading(false);

        // Phase 2: Hydrate Profile, Courses, Exam, Messages & Accounts silently in background
        fetch('/api/student/data?scope=all', { credentials: 'include' })
          .then((r) => (r.ok ? r.json() : null))
          .then((data) => {
            if (!data?.ok) return;
            if (data.student) {
              setStudent((prev) => ({
                ...prev,
                ...data.student,
                mentor: data.student.mentor || prev.mentor,
              }));
            }
            if (Array.isArray(data.attendance)) setAttendance(data.attendance);
            if (Array.isArray(data.timetable)) setTimetable(data.timetable);
            setCourses(Array.isArray(data.courses) ? data.courses : []);
            setDatesheet(Array.isArray(data.datesheet) ? data.datesheet : []);
            setPracticalDatesheet(Array.isArray(data.practicalDatesheet) ? data.practicalDatesheet : []);
            setResults(data.results || { cgpa: null, subjects: [] });
            setAnnouncements(Array.isArray(data.announcements) ? data.announcements : []);
            setMessages(Array.isArray(data.messages) ? data.messages : []);
          })
          .catch(() => {});

        return true;
      }
    } catch {
      // Fallback safely if offline
    }
    setLoading(false);
    return false;
  }, []);

  const resetToDemo = useCallback(() => {
    setIsLive(false);
    setStudent(MOCK_STUDENT);
    setAttendance(MOCK_ATTENDANCE);
    setTimetable(MOCK_TIMETABLE);
    setCourses([]);
    setDatesheet(MOCK_DATESHEET);
    setPracticalDatesheet([]);
    setResults({ cgpa: null, subjects: [] });
    setAnnouncements(MOCK_ANNOUNCEMENTS);
    setMessages(MOCK_MESSAGES);
  }, []);

  return (
    <StudentDataContext.Provider
      value={{
        isLive,
        loading,
        student,
        attendance,
        timetable,
        courses,
        datesheet,
        practicalDatesheet,
        results,
        announcements,
        messages,
        loadLiveStudentData,
        resetToDemo,
      }}
    >
      {children}
    </StudentDataContext.Provider>
  );
}

export function useStudentData() {
  return useContext(StudentDataContext);
}
