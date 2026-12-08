import { useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Download,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import {
  ATTENDANCE_HISTORY_RECORDS,
  MONTHLY_TREND_DATA,
  SEMESTER_SUMMARY,
  STUDENT_PROFILE,
  SUBJECT_ATTENDANCE_LIST,
  WEEKLY_TREND_DATA,
} from '../data/attendanceData';
import { formatReadableDate, getAttendanceThresholdMeta } from '../utils/attendanceLogic';
import { AttendanceLineChart } from './AttendanceLineChart';

interface DashboardScreenProps {
  onViewMyAttendance: (subjectFilter?: string) => void;
  onOpenTimetable: () => void;
  onDownloadReport: () => void;
}

export function DashboardScreen({
  onViewMyAttendance,
  onOpenTimetable,
  onDownloadReport,
}: DashboardScreenProps) {
  const [trendPeriod, setTrendPeriod] = useState<'Weekly' | 'Monthly'>('Weekly');

  const recentActivity = ATTENDANCE_HISTORY_RECORDS.slice(0, 5);
  const chartData = trendPeriod === 'Weekly' ? WEEKLY_TREND_DATA : MONTHLY_TREND_DATA;

  const stats = [
    {
      label: 'Total Subjects',
      value: String(SEMESTER_SUMMARY.totalSubjects),
      detail: 'Semester 5 core courses',
      icon: BookOpen,
      iconBg: 'bg-blue-50 text-[#1E3A8A]',
    },
    {
      label: 'Overall Attendance',
      value: `${SEMESTER_SUMMARY.overallAttendance}%`,
      detail: 'Above 90% honors target',
      icon: TrendingUp,
      iconBg: 'bg-emerald-50 text-[#22C55E]',
    },
    {
      label: 'Classes Attended',
      value: String(SEMESTER_SUMMARY.classesAttended),
      detail: `Out of ${SEMESTER_SUMMARY.totalClasses} conducted`,
      icon: CheckCircle2,
      iconBg: 'bg-sky-50 text-[#3B82F6]',
    },
    {
      label: 'Classes Missed',
      value: String(SEMESTER_SUMMARY.classesMissed),
      detail: 'Within allowed limit',
      icon: XCircle,
      iconBg: 'bg-amber-50 text-[#F59E0B]',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
            Welcome back, {STUDENT_PROFILE.name}!
          </h1>
          <p className="mt-1 text-sm text-slate-600 sm:text-base">
            Here&apos;s your attendance overview for this semester.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 shrink-0">
          <span className="font-medium text-slate-700">{STUDENT_PROFILE.program}</span>
          <span aria-hidden="true">·</span>
          <span>{STUDENT_PROFILE.semester}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{STUDENT_PROFILE.studentId}</span>
        </div>
      </section>

      {/* Dashboard Statistics Cards */}
      <section aria-label="Semester attendance summary" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                  <p className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                    {stat.value}
                  </p>
                </div>
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-lg shrink-0 ${stat.iconBg}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-xs text-slate-500">{stat.detail}</p>
            </div>
          );
        })}
      </section>

      {/* Middle Row: Attendance Overview Line Chart + Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Attendance Overview Chart */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Attendance Overview
              </h2>
              <p className="text-xs text-slate-500">
                {trendPeriod} attendance percentage trend · {SEMESTER_SUMMARY.overallAttendance}% semester average
              </p>
            </div>

            <div
              className="inline-flex items-center gap-1 self-start rounded-lg bg-slate-100 p-1"
              role="group"
              aria-label="Chart time period"
            >
              {(['Weekly', 'Monthly'] as const).map((period) => (
                <button
                  key={period}
                  type="button"
                  onClick={() => setTrendPeriod(period)}
                  aria-pressed={trendPeriod === period}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    trendPeriod === period
                      ? 'bg-white text-[#1E3A8A] shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>

          <AttendanceLineChart data={chartData} periodLabel={trendPeriod} />
        </section>

        {/* Right Column: Quick Actions + Recent Attendance Activity */}
        <div className="space-y-6 lg:col-span-5">
          {/* Quick Actions */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="font-display text-lg font-semibold text-slate-900">Quick Actions</h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Jump directly to records, schedules, or semester exports.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-2.5">
              <button
                type="button"
                onClick={() => onViewMyAttendance()}
                className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-left text-sm font-medium text-slate-800 transition-colors hover:border-[#3B82F6] hover:bg-blue-50/50 hover:text-[#1E3A8A]"
              >
                <span className="flex items-center gap-3">
                  <ClipboardCheck className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                  <span>View My Attendance</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenTimetable}
                className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-left text-sm font-medium text-slate-800 transition-colors hover:border-[#3B82F6] hover:bg-blue-50/50 hover:text-[#1E3A8A]"
              >
                <span className="flex items-center gap-3">
                  <CalendarDays className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                  <span>View Timetable</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onDownloadReport}
                className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-left text-sm font-medium text-slate-800 transition-colors hover:border-[#3B82F6] hover:bg-blue-50/50 hover:text-[#1E3A8A]"
              >
                <span className="flex items-center gap-3">
                  <Download className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                  <span>Download Attendance Report</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </button>
            </div>
          </section>

          {/* Recent Attendance Activity */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Recent Attendance Activity
              </h2>
              <button
                type="button"
                onClick={() => onViewMyAttendance()}
                className="text-xs font-semibold text-[#3B82F6] hover:text-[#1E3A8A] whitespace-nowrap shrink-0"
              >
                View all
              </button>
            </div>

            <div className="mt-4 divide-y divide-slate-100">
              {recentActivity.map((item) => {
                const isPresent = item.status === 'Present';
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">{item.subject}</p>
                      <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                        {formatReadableDate(item.date)} · {item.sessionTime}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                        isPresent ? 'text-emerald-700' : 'text-red-600'
                      }`}
                    >
                      {isPresent ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5 text-[#EF4444]" aria-hidden="true" />
                      )}
                      {item.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Subject-wise Attendance */}
      <section className="space-y-4 pt-2">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Subject-wise Attendance
            </h2>
            <p className="text-xs text-slate-500">
              Click any subject to inspect its detailed class history.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#22C55E]" aria-hidden="true" />
              Above 90%
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#F59E0B]" aria-hidden="true" />
              75% – 90%
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#EF4444]" aria-hidden="true" />
              Below 75%
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {SUBJECT_ATTENDANCE_LIST.map((subject) => {
            const meta = getAttendanceThresholdMeta(subject.percentage);
            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onViewMyAttendance(subject.name)}
                className="group rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-[#3B82F6] focus-visible:outline-2 focus-visible:outline-[#1E3A8A]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-slate-500">{subject.code}</p>
                    <h3 className="mt-0.5 truncate text-sm font-semibold text-slate-900 group-hover:text-[#1E3A8A]">
                      {subject.name}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-slate-500">{subject.facultyName}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-display text-lg font-bold text-slate-900 tabular-nums">
                      {subject.percentage}%
                    </span>
                    <p className={`text-[11px] font-medium ${meta.textColorClass}`}>{meta.label}</p>
                  </div>
                </div>

                <div
                  className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-slate-200"
                  role="progressbar"
                  aria-valuenow={subject.percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${subject.name} attendance ${subject.percentage}%`}
                >
                  <div
                    className={`h-full rounded-full ${meta.barBgClass}`}
                    style={{ width: `${subject.percentage}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
