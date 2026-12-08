import type { AttendanceRecord, AttendanceStatus, SubjectAttendance } from '../data/attendanceData';

export interface ThresholdMeta {
  level: 'optimal' | 'monitor' | 'risk';
  label: string;
  barColorHex: string;
  barBgClass: string;
  textColorClass: string;
}

export function getAttendanceThresholdMeta(percentage: number): ThresholdMeta {
  if (percentage > 90) {
    return {
      level: 'optimal',
      label: 'Optimal (>90%)',
      barColorHex: '#22C55E',
      barBgClass: 'bg-[#22C55E]',
      textColorClass: 'text-emerald-700',
    };
  }
  if (percentage >= 75) {
    return {
      level: 'monitor',
      label: 'Monitor (75–90%)',
      barColorHex: '#F59E0B',
      barBgClass: 'bg-[#F59E0B]',
      textColorClass: 'text-amber-700',
    };
  }
  return {
    level: 'risk',
    label: 'At Risk (<75%)',
    barColorHex: '#EF4444',
    barBgClass: 'bg-[#EF4444]',
    textColorClass: 'text-red-700',
  };
}

export interface AttendanceFilterOptions {
  subject: string; // 'all' or subject name
  search: string;
  startDate: string; // '' or YYYY-MM-DD
  endDate: string; // '' or YYYY-MM-DD
  status?: 'All' | AttendanceStatus;
}

export function filterAttendanceRecords(
  records: AttendanceRecord[],
  options: AttendanceFilterOptions,
): AttendanceRecord[] {
  const query = options.search.trim().toLowerCase();
  return records.filter((record) => {
    if (options.subject !== 'all' && record.subject !== options.subject) {
      return false;
    }
    if (options.status && options.status !== 'All' && record.status !== options.status) {
      return false;
    }
    if (options.startDate && record.date < options.startDate) {
      return false;
    }
    if (options.endDate && record.date > options.endDate) {
      return false;
    }
    if (query) {
      const haystack = `${record.subject} ${record.facultyName} ${record.topic} ${record.status} ${record.date}`.toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });
}

export function filterSubjects(
  subjects: SubjectAttendance[],
  selectedSubject: string,
  search: string,
): SubjectAttendance[] {
  const query = search.trim().toLowerCase();
  return subjects.filter((subj) => {
    if (selectedSubject !== 'all' && subj.name !== selectedSubject) {
      return false;
    }
    if (query) {
      const haystack = `${subj.name} ${subj.code} ${subj.facultyName}`.toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });
}

export interface PaginatedResult<T> {
  items: T[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  startIndex: number;
  endIndex: number;
}

export function paginateRecords<T>(
  records: T[],
  requestedPage: number,
  pageSize: number,
): PaginatedResult<T> {
  const safePageSize = Math.max(1, pageSize);
  const totalItems = records.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize));
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);
  const start = (currentPage - 1) * safePageSize;
  const end = Math.min(start + safePageSize, totalItems);
  return {
    items: records.slice(start, end),
    totalItems,
    totalPages,
    currentPage,
    startIndex: totalItems === 0 ? 0 : start + 1,
    endIndex: end,
  };
}

export function formatReadableDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[month - 1]} ${String(day).padStart(2, '0')}, ${year}`;
}

export function generateAttendanceCsv(
  studentName: string,
  subjects: SubjectAttendance[],
  records: AttendanceRecord[],
): string {
  const lines: string[] = [
    `AttendEase Attendance Report - ${studentName}`,
    '',
    'Subject-wise Summary',
    'Code,Subject,Faculty,Percentage,Standing',
  ];

  for (const subj of subjects) {
    const meta = getAttendanceThresholdMeta(subj.percentage);
    lines.push(
      `"${subj.code}","${subj.name}","${subj.facultyName}","${subj.percentage}%","${meta.label}"`,
    );
  }

  lines.push('');
  lines.push('Detailed Attendance History');
  lines.push('Date,Subject,Attendance Status,Faculty Name,Topic');

  for (const rec of records) {
    lines.push(
      `"${rec.date}","${rec.subject}","${rec.status}","${rec.facultyName}","${rec.topic}"`,
    );
  }

  return lines.join('\n');
}

export function validateLoginForm(email: string, password: string): {
  valid: boolean;
  emailError?: string;
  passwordError?: string;
} {
  const trimmedEmail = email.trim();
  const trimmedPassword = password.trim();
  let emailError: string | undefined;
  let passwordError: string | undefined;

  if (!trimmedEmail) {
    emailError = 'Please enter your university email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    emailError = 'Please enter a valid email address.';
  }

  if (!trimmedPassword) {
    passwordError = 'Please enter your password.';
  } else if (trimmedPassword.length < 4) {
    passwordError = 'Password must be at least 4 characters.';
  }

  return {
    valid: !emailError && !passwordError,
    emailError,
    passwordError,
  };
}
