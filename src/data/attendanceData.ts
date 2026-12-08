export type AttendanceStatus = 'Present' | 'Absent';

export interface SubjectAttendance {
  id: string;
  code: string;
  name: string;
  percentage: number;
  facultyName: string;
  attendedClasses: number;
  totalClasses: number;
  credits: number;
  scheduleSummary: string;
}

export interface AttendanceRecord {
  id: string;
  date: string; // YYYY-MM-DD
  subjectId: string;
  subject: string;
  status: AttendanceStatus;
  facultyName: string;
  sessionTime: string;
  topic: string;
}

export interface AttendanceTrendPoint {
  label: string;
  percentage: number;
  attended: number;
  total: number;
}

export interface TimetableSlot {
  day: string;
  time: string;
  subject: string;
  code: string;
  room: string;
  facultyName: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  timeAgo: string;
  unread: boolean;
  tone: 'info' | 'warning' | 'success';
}

export const STUDENT_PROFILE = {
  name: 'Vishwa Patil',
  email: 'vishwapatil437@gmail.com',
  studentId: 'CS2024-042',
  program: 'B.Tech Computer Science',
  semester: 'Semester 5',
  avatarUrl: '/src/assets/images/vishwa_patil_avatar_1796745839832.jpg',
};

export const LOGIN_ILLUSTRATION_URL =
  '/src/assets/images/login_student_illustration_1796745836360.jpg';

export const SEMESTER_SUMMARY = {
  totalSubjects: 6,
  overallAttendance: 92.5,
  classesAttended: 74,
  classesMissed: 6,
  totalClasses: 80,
};

export const SUBJECT_ATTENDANCE_LIST: SubjectAttendance[] = [
  {
    id: 'ds',
    code: 'CS301',
    name: 'Data Structures',
    percentage: 95,
    facultyName: 'Dr. Ananya Deshmukh',
    attendedClasses: 19,
    totalClasses: 20,
    credits: 4,
    scheduleSummary: 'Mon, Wed, Fri · 09:00 AM',
  },
  {
    id: 'wd',
    code: 'CS304',
    name: 'Web Development',
    percentage: 90,
    facultyName: 'Prof. Rohan Kulkarni',
    attendedClasses: 9,
    totalClasses: 10,
    credits: 3,
    scheduleSummary: 'Tue, Thu · 10:30 AM',
  },
  {
    id: 'dbms',
    code: 'CS302',
    name: 'Database Systems',
    percentage: 88,
    facultyName: 'Dr. Meera Iyer',
    attendedClasses: 22,
    totalClasses: 25,
    credits: 4,
    scheduleSummary: 'Mon, Thu · 11:45 AM',
  },
  {
    id: 'os',
    code: 'CS303',
    name: 'Operating Systems',
    percentage: 96,
    facultyName: 'Prof. Siddharth Rao',
    attendedClasses: 24,
    totalClasses: 25,
    credits: 4,
    scheduleSummary: 'Tue, Fri · 01:30 PM',
  },
  {
    id: 'aiml',
    code: 'CS305',
    name: 'AI & ML',
    percentage: 91,
    facultyName: 'Dr. Kavita Nair',
    attendedClasses: 10,
    totalClasses: 11,
    credits: 4,
    scheduleSummary: 'Wed, Fri · 02:45 PM',
  },
  {
    id: 'cn',
    code: 'CS306',
    name: 'Computer Networks',
    percentage: 93,
    facultyName: 'Prof. Vikram Joshi',
    attendedClasses: 14,
    totalClasses: 15,
    credits: 3,
    scheduleSummary: 'Mon, Thu · 03:30 PM',
  },
];

export const WEEKLY_TREND_DATA: AttendanceTrendPoint[] = [
  { label: 'Week 1', percentage: 88, attended: 11, total: 12 },
  { label: 'Week 2', percentage: 91, attended: 10, total: 11 },
  { label: 'Week 3', percentage: 90, attended: 9, total: 10 },
  { label: 'Week 4', percentage: 94, attended: 15, total: 16 },
  { label: 'Week 5', percentage: 92, attended: 12, total: 13 },
  { label: 'Week 6', percentage: 96, attended: 17, total: 18 },
];

export const MONTHLY_TREND_DATA: AttendanceTrendPoint[] = [
  { label: 'Jul', percentage: 87, attended: 13, total: 15 },
  { label: 'Aug', percentage: 90, attended: 18, total: 20 },
  { label: 'Sep', percentage: 91, attended: 20, total: 22 },
  { label: 'Oct', percentage: 94, attended: 16, total: 17 },
  { label: 'Nov', percentage: 93, attended: 14, total: 15 },
  { label: 'Dec', percentage: 95, attended: 19, total: 20 },
];

export const ATTENDANCE_HISTORY_RECORDS: AttendanceRecord[] = [
  {
    id: 'rec-01',
    date: '2026-12-08',
    subjectId: 'os',
    subject: 'Operating Systems',
    status: 'Present',
    facultyName: 'Prof. Siddharth Rao',
    sessionTime: '01:30 PM',
    topic: 'Virtual Memory & Page Replacement',
  },
  {
    id: 'rec-02',
    date: '2026-12-08',
    subjectId: 'wd',
    subject: 'Web Development',
    status: 'Present',
    facultyName: 'Prof. Rohan Kulkarni',
    sessionTime: '10:30 AM',
    topic: 'React Server Patterns & State Sync',
  },
  {
    id: 'rec-03',
    date: '2026-12-07',
    subjectId: 'ds',
    subject: 'Data Structures',
    status: 'Present',
    facultyName: 'Dr. Ananya Deshmukh',
    sessionTime: '09:00 AM',
    topic: 'Red-Black Trees & Rotations',
  },
  {
    id: 'rec-04',
    date: '2026-12-07',
    subjectId: 'dbms',
    subject: 'Database Systems',
    status: 'Absent',
    facultyName: 'Dr. Meera Iyer',
    sessionTime: '11:45 AM',
    topic: 'B+ Tree Indexing & Query Plans',
  },
  {
    id: 'rec-05',
    date: '2026-12-07',
    subjectId: 'cn',
    subject: 'Computer Networks',
    status: 'Present',
    facultyName: 'Prof. Vikram Joshi',
    sessionTime: '03:30 PM',
    topic: 'TCP Congestion Control',
  },
  {
    id: 'rec-06',
    date: '2026-12-04',
    subjectId: 'aiml',
    subject: 'AI & ML',
    status: 'Present',
    facultyName: 'Dr. Kavita Nair',
    sessionTime: '02:45 PM',
    topic: 'Gradient Boosting Ensembles',
  },
  {
    id: 'rec-07',
    date: '2026-12-04',
    subjectId: 'ds',
    subject: 'Data Structures',
    status: 'Present',
    facultyName: 'Dr. Ananya Deshmukh',
    sessionTime: '09:00 AM',
    topic: 'Dijkstra & Bellman-Ford Paths',
  },
  {
    id: 'rec-08',
    date: '2026-12-03',
    subjectId: 'wd',
    subject: 'Web Development',
    status: 'Absent',
    facultyName: 'Prof. Rohan Kulkarni',
    sessionTime: '10:30 AM',
    topic: 'REST API Rate Limiting',
  },
  {
    id: 'rec-09',
    date: '2026-12-03',
    subjectId: 'dbms',
    subject: 'Database Systems',
    status: 'Present',
    facultyName: 'Dr. Meera Iyer',
    sessionTime: '11:45 AM',
    topic: 'ACID Transactions & Locking',
  },
  {
    id: 'rec-10',
    date: '2026-12-02',
    subjectId: 'ds',
    subject: 'Data Structures',
    status: 'Present',
    facultyName: 'Dr. Ananya Deshmukh',
    sessionTime: '09:00 AM',
    topic: 'Topological Sort & DAGs',
  },
  {
    id: 'rec-11',
    date: '2026-12-02',
    subjectId: 'aiml',
    subject: 'AI & ML',
    status: 'Present',
    facultyName: 'Dr. Kavita Nair',
    sessionTime: '02:45 PM',
    topic: 'Cross-Validation & Regularization',
  },
  {
    id: 'rec-12',
    date: '2026-12-01',
    subjectId: 'os',
    subject: 'Operating Systems',
    status: 'Present',
    facultyName: 'Prof. Siddharth Rao',
    sessionTime: '01:30 PM',
    topic: 'Deadlock Avoidance & Banker Algo',
  },
  {
    id: 'rec-13',
    date: '2026-11-30',
    subjectId: 'cn',
    subject: 'Computer Networks',
    status: 'Present',
    facultyName: 'Prof. Vikram Joshi',
    sessionTime: '03:30 PM',
    topic: 'OSPF & BGP Routing Protocols',
  },
  {
    id: 'rec-14',
    date: '2026-11-30',
    subjectId: 'dbms',
    subject: 'Database Systems',
    status: 'Present',
    facultyName: 'Dr. Meera Iyer',
    sessionTime: '11:45 AM',
    topic: 'Third Normal Form & BCNF',
  },
  {
    id: 'rec-15',
    date: '2026-11-27',
    subjectId: 'aiml',
    subject: 'AI & ML',
    status: 'Absent',
    facultyName: 'Dr. Kavita Nair',
    sessionTime: '02:45 PM',
    topic: 'Support Vector Machines',
  },
  {
    id: 'rec-16',
    date: '2026-11-27',
    subjectId: 'os',
    subject: 'Operating Systems',
    status: 'Present',
    facultyName: 'Prof. Siddharth Rao',
    sessionTime: '01:30 PM',
    topic: 'POSIX Threads & Mutexes',
  },
  {
    id: 'rec-17',
    date: '2026-11-26',
    subjectId: 'wd',
    subject: 'Web Development',
    status: 'Present',
    facultyName: 'Prof. Rohan Kulkarni',
    sessionTime: '10:30 AM',
    topic: 'Accessible Forms & Validation',
  },
  {
    id: 'rec-18',
    date: '2026-11-26',
    subjectId: 'cn',
    subject: 'Computer Networks',
    status: 'Absent',
    facultyName: 'Prof. Vikram Joshi',
    sessionTime: '03:30 PM',
    topic: 'Subnetting & CIDR Masks',
  },
  {
    id: 'rec-19',
    date: '2026-11-25',
    subjectId: 'ds',
    subject: 'Data Structures',
    status: 'Absent',
    facultyName: 'Dr. Ananya Deshmukh',
    sessionTime: '09:00 AM',
    topic: 'Trie & Suffix Structures',
  },
  {
    id: 'rec-20',
    date: '2026-11-24',
    subjectId: 'os',
    subject: 'Operating Systems',
    status: 'Present',
    facultyName: 'Prof. Siddharth Rao',
    sessionTime: '01:30 PM',
    topic: 'CPU Scheduling Algorithms',
  },
  {
    id: 'rec-21',
    date: '2026-11-21',
    subjectId: 'dbms',
    subject: 'Database Systems',
    status: 'Absent',
    facultyName: 'Dr. Meera Iyer',
    sessionTime: '11:45 AM',
    topic: 'Relational Algebra Joins',
  },
  {
    id: 'rec-22',
    date: '2026-11-20',
    subjectId: 'wd',
    subject: 'Web Development',
    status: 'Present',
    facultyName: 'Prof. Rohan Kulkarni',
    sessionTime: '10:30 AM',
    topic: 'CSS Grid & Responsive Layouts',
  },
  {
    id: 'rec-23',
    date: '2026-11-19',
    subjectId: 'aiml',
    subject: 'AI & ML',
    status: 'Present',
    facultyName: 'Dr. Kavita Nair',
    sessionTime: '02:45 PM',
    topic: 'Decision Trees & Entropy',
  },
  {
    id: 'rec-24',
    date: '2026-11-18',
    subjectId: 'cn',
    subject: 'Computer Networks',
    status: 'Present',
    facultyName: 'Prof. Vikram Joshi',
    sessionTime: '03:30 PM',
    topic: 'HTTP/3 & QUIC Transport',
  },
];

export const WEEKLY_TIMETABLE: TimetableSlot[] = [
  {
    day: 'Monday',
    time: '09:00 AM – 10:00 AM',
    subject: 'Data Structures',
    code: 'CS301',
    room: 'LH-204',
    facultyName: 'Dr. Ananya Deshmukh',
  },
  {
    day: 'Monday',
    time: '11:45 AM – 12:45 PM',
    subject: 'Database Systems',
    code: 'CS302',
    room: 'CS-Lab 2',
    facultyName: 'Dr. Meera Iyer',
  },
  {
    day: 'Monday',
    time: '03:30 PM – 04:30 PM',
    subject: 'Computer Networks',
    code: 'CS306',
    room: 'LH-108',
    facultyName: 'Prof. Vikram Joshi',
  },
  {
    day: 'Tuesday',
    time: '10:30 AM – 11:30 AM',
    subject: 'Web Development',
    code: 'CS304',
    room: 'CS-Lab 1',
    facultyName: 'Prof. Rohan Kulkarni',
  },
  {
    day: 'Tuesday',
    time: '01:30 PM – 02:30 PM',
    subject: 'Operating Systems',
    code: 'CS303',
    room: 'LH-302',
    facultyName: 'Prof. Siddharth Rao',
  },
  {
    day: 'Wednesday',
    time: '09:00 AM – 10:00 AM',
    subject: 'Data Structures',
    code: 'CS301',
    room: 'LH-204',
    facultyName: 'Dr. Ananya Deshmukh',
  },
  {
    day: 'Wednesday',
    time: '02:45 PM – 03:45 PM',
    subject: 'AI & ML',
    code: 'CS305',
    room: 'AI-Studio 1',
    facultyName: 'Dr. Kavita Nair',
  },
  {
    day: 'Thursday',
    time: '10:30 AM – 11:30 AM',
    subject: 'Web Development',
    code: 'CS304',
    room: 'CS-Lab 1',
    facultyName: 'Prof. Rohan Kulkarni',
  },
  {
    day: 'Thursday',
    time: '11:45 AM – 12:45 PM',
    subject: 'Database Systems',
    code: 'CS302',
    room: 'LH-201',
    facultyName: 'Dr. Meera Iyer',
  },
  {
    day: 'Friday',
    time: '01:30 PM – 02:30 PM',
    subject: 'Operating Systems',
    code: 'CS303',
    room: 'LH-302',
    facultyName: 'Prof. Siddharth Rao',
  },
  {
    day: 'Friday',
    time: '02:45 PM – 03:45 PM',
    subject: 'AI & ML',
    code: 'CS305',
    room: 'AI-Studio 1',
    facultyName: 'Dr. Kavita Nair',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Database Systems at 88%',
    detail: 'Attend next 2 classes to move Database Systems above the 90% optimal mark.',
    timeAgo: '2h ago',
    unread: true,
    tone: 'warning',
  },
  {
    id: 'notif-2',
    title: 'Operating Systems Milestone',
    detail: 'Your attendance in Operating Systems reached 96% this week.',
    timeAgo: '1d ago',
    unread: true,
    tone: 'success',
  },
  {
    id: 'notif-3',
    title: 'Semester 5 Report Ready',
    detail: 'Your verified attendance transcript for Nov–Dec 2026 is ready for CSV export.',
    timeAgo: '3d ago',
    unread: false,
    tone: 'info',
  },
];
