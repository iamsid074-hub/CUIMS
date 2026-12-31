import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  STUDENT as MOCK_STUDENT,
  SUBJECTS_ATTENDANCE as MOCK_ATTENDANCE,
  TODAY_CLASSES as MOCK_TIMETABLE,
  DATESHEET_EXAMS as MOCK_DATESHEET,
} from '../data/mockData';

const StudentDataContext = createContext({
  isLive: false,
  loading: false,
  student: MOCK_STUDENT,
  attendance: MOCK_ATTENDANCE,
  timetable: MOCK_TIMETABLE,
  datesheet: MOCK_DATESHEET,
  loadLiveStudentData: async () => false,
  resetToDemo: () => {},
});

export function StudentDataProvider({ children }) {
  const [isLive, setIsLive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [student, setStudent] = useState(MOCK_STUDENT);
  const [attendance, setAttendance] = useState(MOCK_ATTENDANCE);
  const [timetable, setTimetable] = useState(MOCK_TIMETABLE);
  const [datesheet, setDatesheet] = useState(MOCK_DATESHEET);

  const loadLiveStudentData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/student/data', { credentials: 'include' });
      if (!res.ok) {
        setLoading(false);
        return false;
      }
      const data = await res.json();
      if (data?.ok) {
        if (data.student) {
          setStudent({
            ...MOCK_STUDENT,
            ...data.student,
            mentor: {
              ...MOCK_STUDENT.mentor,
              ...(data.student.mentor || {}),
            },
          });
        }
        if (Array.isArray(data.attendance) && data.attendance.length > 0) {
          setAttendance(data.attendance);
        }
        if (Array.isArray(data.timetable) && data.timetable.length > 0) {
          setTimetable(data.timetable);
        }
        if (Array.isArray(data.datesheet) && data.datesheet.length > 0) {
          setDatesheet(data.datesheet);
        }
        setIsLive(true);
        setLoading(false);
        return true;
      }
    } catch {
      // Fallback safely if offline or local Vite without /api
    }
    setLoading(false);
    return false;
  }, []);

  const resetToDemo = useCallback(() => {
    setIsLive(false);
    setStudent(MOCK_STUDENT);
    setAttendance(MOCK_ATTENDANCE);
    setTimetable(MOCK_TIMETABLE);
    setDatesheet(MOCK_DATESHEET);
  }, []);

  return (
    <StudentDataContext.Provider
      value={{
        isLive,
        loading,
        student,
        attendance,
        timetable,
        datesheet,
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
