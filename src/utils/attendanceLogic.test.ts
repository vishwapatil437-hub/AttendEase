import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ATTENDANCE_HISTORY_RECORDS,
  SEMESTER_SUMMARY,
  SUBJECT_ATTENDANCE_LIST,
} from '../data/attendanceData';
import {
  filterAttendanceRecords,
  filterSubjects,
  formatReadableDate,
  generateAttendanceCsv,
  getAttendanceThresholdMeta,
  paginateRecords,
  validateLoginForm,
} from './attendanceLogic';

test('threshold colors follow >90 green, 75-90 orange, <75 red rules', () => {
  assert.equal(getAttendanceThresholdMeta(95).level, 'optimal');
  assert.equal(getAttendanceThresholdMeta(95).barColorHex, '#22C55E');

  assert.equal(getAttendanceThresholdMeta(90).level, 'monitor');
  assert.equal(getAttendanceThresholdMeta(90).barColorHex, '#F59E0B');

  assert.equal(getAttendanceThresholdMeta(88).level, 'monitor');
  assert.equal(getAttendanceThresholdMeta(75).level, 'monitor');

  assert.equal(getAttendanceThresholdMeta(74).level, 'risk');
  assert.equal(getAttendanceThresholdMeta(74).barColorHex, '#EF4444');
});

test('semester summary and subject records match Vishwa Patil requirements', () => {
  assert.equal(SEMESTER_SUMMARY.totalSubjects, 6);
  assert.equal(SEMESTER_SUMMARY.overallAttendance, 92.5);
  assert.equal(SEMESTER_SUMMARY.classesAttended, 74);
  assert.equal(SEMESTER_SUMMARY.classesMissed, 6);
  assert.equal(SEMESTER_SUMMARY.totalClasses, 80);
  assert.equal(SUBJECT_ATTENDANCE_LIST.length, 6);
});

test('filtering by subject, date range, status, and search works accurately', () => {
  const dbmsOnly = filterAttendanceRecords(ATTENDANCE_HISTORY_RECORDS, {
    subject: 'Database Systems',
    search: '',
    startDate: '',
    endDate: '',
  });
  assert.ok(dbmsOnly.length > 0);
  assert.ok(dbmsOnly.every((r) => r.subject === 'Database Systems'));

  const absentOnly = filterAttendanceRecords(ATTENDANCE_HISTORY_RECORDS, {
    subject: 'all',
    search: '',
    startDate: '',
    endDate: '',
    status: 'Absent',
  });
  assert.ok(absentOnly.length > 0);
  assert.ok(absentOnly.every((r) => r.status === 'Absent'));

  const facultySearch = filterAttendanceRecords(ATTENDANCE_HISTORY_RECORDS, {
    subject: 'all',
    search: 'Siddharth Rao',
    startDate: '2026-12-01',
    endDate: '2026-12-08',
  });
  assert.ok(facultySearch.length > 0);
  assert.ok(facultySearch.every((r) => r.facultyName.includes('Siddharth Rao')));
});

test('subject filtering matches subject name and faculty', () => {
  const filtered = filterSubjects(SUBJECT_ATTENDANCE_LIST, 'all', 'AI & ML');
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].percentage, 91);
});

test('pagination slices records and clamps out-of-bounds page numbers', () => {
  const page2 = paginateRecords(ATTENDANCE_HISTORY_RECORDS, 2, 8);
  assert.equal(page2.currentPage, 2);
  assert.equal(page2.totalPages, 3);
  assert.equal(page2.items.length, 8);
  assert.equal(page2.startIndex, 9);
  assert.equal(page2.endIndex, 16);

  const clamped = paginateRecords(ATTENDANCE_HISTORY_RECORDS, 99, 8);
  assert.equal(clamped.currentPage, 3);
});

test('date formatting and CSV report generation produce valid output', () => {
  assert.equal(formatReadableDate('2026-12-08'), 'Dec 08, 2026');
  const csv = generateAttendanceCsv(
    'Vishwa Patil',
    SUBJECT_ATTENDANCE_LIST,
    ATTENDANCE_HISTORY_RECORDS.slice(0, 3),
  );
  assert.match(csv, /Vishwa Patil/);
  assert.match(csv, /Data Structures/);
  assert.match(csv, /Operating Systems/);
});

test('login validation rejects empty or malformed inputs', () => {
  const emptyRes = validateLoginForm('', '');
  assert.equal(emptyRes.valid, false);
  assert.ok(emptyRes.emailError);
  assert.ok(emptyRes.passwordError);

  const validRes = validateLoginForm('vishwapatil437@gmail.com', 'password123');
  assert.equal(validRes.valid, true);
});
