/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { AppShell, type AppScreen } from './components/AppShell';
import { AttendanceManagementScreen } from './components/AttendanceManagementScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { LoginScreen } from './components/LoginScreen';
import { SettingsModal, TimetableModal } from './components/Modals';
import {
  ATTENDANCE_HISTORY_RECORDS,
  INITIAL_NOTIFICATIONS,
  STUDENT_PROFILE,
  SUBJECT_ATTENDANCE_LIST,
  type NotificationItem,
} from './data/attendanceData';
import { generateAttendanceCsv } from './utils/attendanceLogic';

const PREFS_STORAGE_KEY = 'attendease_vishwa_prefs_v1';

function getInitialScreen(): AppScreen {
  if (typeof window === 'undefined') return 'login';
  const params = new URLSearchParams(window.location.search);
  const screenParam = params.get('screen');
  if (screenParam === 'dashboard' || screenParam === 'attendance' || screenParam === 'login') {
    return screenParam;
  }
  if (params.get('autostart') === '1') {
    return 'dashboard';
  }
  return 'login';
}

export default function App() {
  const [activeScreen, setActiveScreen] = useState<AppScreen>(getInitialScreen);
  const [attendanceSubjectFilter, setAttendanceSubjectFilter] = useState<string>('all');
  const [attendanceSearchQuery, setAttendanceSearchQuery] = useState<string>('');
  const [focusSubjectsKey, setFocusSubjectsKey] = useState<number>(0);

  const [timetableOpen, setTimetableOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [prefs, setPrefs] = useState(() => {
    try {
      const raw = localStorage.getItem(PREFS_STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as {
          thresholdTarget: number;
          emailAlerts: boolean;
          weeklyDigest: boolean;
        };
      }
    } catch {
      // Ignore storage errors
    }
    return {
      thresholdTarget: 90,
      emailAlerts: true,
      weeklyDigest: true,
    };
  });

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const handleSignIn = (_rememberMe: boolean) => {
    setActiveScreen('dashboard');
    showToast(`Signed in as ${STUDENT_PROFILE.name}.`);
  };

  const handleNavigateScreen = (screen: AppScreen) => {
    if (screen === 'attendance') {
      setAttendanceSubjectFilter('all');
      setAttendanceSearchQuery('');
    }
    setActiveScreen(screen);
  };

  const handleViewMyAttendance = (subjectFilter?: string) => {
    setAttendanceSubjectFilter(subjectFilter || 'all');
    setAttendanceSearchQuery('');
    setActiveScreen('attendance');
  };

  const handleFocusSubjects = () => {
    setAttendanceSubjectFilter('all');
    setActiveScreen('attendance');
    setFocusSubjectsKey((k) => k + 1);
  };

  const handleQuickSearch = (query: string) => {
    setAttendanceSubjectFilter('all');
    setAttendanceSearchQuery(query);
    setActiveScreen('attendance');
  };

  const handleDownloadReport = (filteredCount?: number, subjectFilter?: string) => {
    const recordsToExport =
      subjectFilter && subjectFilter !== 'all'
        ? ATTENDANCE_HISTORY_RECORDS.filter((r) => r.subject === subjectFilter)
        : ATTENDANCE_HISTORY_RECORDS;

    const csv = generateAttendanceCsv(
      STUDENT_PROFILE.name,
      SUBJECT_ATTENDANCE_LIST,
      recordsToExport,
    );

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'AttendEase_Vishwa_Patil_Report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    const recordLabel =
      typeof filteredCount === 'number'
        ? `${filteredCount} attendance records`
        : `${recordsToExport.length} attendance records`;
    showToast(`Downloaded CSV report (${recordLabel}) for ${STUDENT_PROFILE.name}.`);
  };

  const handleSavePrefs = (nextPrefs: {
    thresholdTarget: number;
    emailAlerts: boolean;
    weeklyDigest: boolean;
  }) => {
    setPrefs(nextPrefs);
    try {
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(nextPrefs));
    } catch {
      // Ignore storage errors
    }
    showToast(`Preferences saved (${nextPrefs.thresholdTarget}% target).`);
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <>
      {activeScreen === 'login' ? (
        <LoginScreen onSignIn={handleSignIn} />
      ) : (
        <AppShell
          activeScreen={activeScreen}
          onNavigateScreen={handleNavigateScreen}
          onFocusSubjects={handleFocusSubjects}
          onOpenTimetable={() => setTimetableOpen(true)}
          onOpenSettings={() => setSettingsOpen(true)}
          onQuickSearch={handleQuickSearch}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
        >
          {activeScreen === 'dashboard' ? (
            <DashboardScreen
              onViewMyAttendance={handleViewMyAttendance}
              onOpenTimetable={() => setTimetableOpen(true)}
              onDownloadReport={() => handleDownloadReport()}
            />
          ) : (
            <AttendanceManagementScreen
              initialSubjectFilter={attendanceSubjectFilter}
              initialSearchQuery={attendanceSearchQuery}
              focusSubjectsSectionKey={focusSubjectsKey}
              onDownloadReport={(count, subj) => handleDownloadReport(count, subj)}
            />
          )}
        </AppShell>
      )}

      <TimetableModal open={timetableOpen} onClose={() => setTimetableOpen(false)} />

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        thresholdTarget={prefs.thresholdTarget}
        emailAlerts={prefs.emailAlerts}
        weeklyDigest={prefs.weeklyDigest}
        onSave={handleSavePrefs}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 text-[#22C55E] shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
            className="ml-1 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </>
  );
}
