import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  RotateCcw,
  Search,
  XCircle,
} from 'lucide-react';
import {
  ATTENDANCE_HISTORY_RECORDS,
  SEMESTER_SUMMARY,
  SUBJECT_ATTENDANCE_LIST,
  type AttendanceStatus,
} from '../data/attendanceData';
import {
  filterAttendanceRecords,
  filterSubjects,
  formatReadableDate,
  getAttendanceThresholdMeta,
  paginateRecords,
} from '../utils/attendanceLogic';

interface AttendanceManagementScreenProps {
  initialSubjectFilter?: string;
  initialSearchQuery?: string;
  focusSubjectsSectionKey?: number;
  onDownloadReport: (filteredCount: number, subjectFilter: string) => void;
}

const PAGE_SIZE = 8;

export function AttendanceManagementScreen({
  initialSubjectFilter = 'all',
  initialSearchQuery = '',
  focusSubjectsSectionKey = 0,
  onDownloadReport,
}: AttendanceManagementScreenProps) {
  const [selectedSubject, setSelectedSubject] = useState<string>(initialSubjectFilter);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearchQuery);
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'All' | AttendanceStatus>('All');
  const [currentPage, setCurrentPage] = useState<number>(1);

  useEffect(() => {
    setSelectedSubject(initialSubjectFilter);
    setCurrentPage(1);
  }, [initialSubjectFilter]);

  useEffect(() => {
    if (initialSearchQuery !== undefined) {
      setSearchQuery(initialSearchQuery);
      setCurrentPage(1);
    }
  }, [initialSearchQuery]);

  useEffect(() => {
    if (focusSubjectsSectionKey > 0) {
      const el = document.getElementById('subject-attendance-details');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [focusSubjectsSectionKey]);

  const filteredSubjects = filterSubjects(SUBJECT_ATTENDANCE_LIST, selectedSubject, searchQuery);

  const filteredRecords = filterAttendanceRecords(ATTENDANCE_HISTORY_RECORDS, {
    subject: selectedSubject,
    search: searchQuery,
    startDate,
    endDate,
    status: statusFilter,
  });

  const pagination = paginateRecords(filteredRecords, currentPage, PAGE_SIZE);

  const hasActiveFilters =
    selectedSubject !== 'all' ||
    searchQuery.trim() !== '' ||
    startDate !== '' ||
    endDate !== '' ||
    statusFilter !== 'All';

  const resetAllFilters = () => {
    setSelectedSubject('all');
    setSearchQuery('');
    setStartDate('');
    setEndDate('');
    setStatusFilter('All');
    setCurrentPage(1);
  };

  const summaryCards = [
    {
      label: 'Total Classes',
      value: String(SEMESTER_SUMMARY.totalClasses),
      note: 'Conducted this semester',
    },
    {
      label: 'Attended Classes',
      value: String(SEMESTER_SUMMARY.classesAttended),
      note: 'Verified present sessions',
    },
    {
      label: 'Absent Classes',
      value: String(SEMESTER_SUMMARY.classesMissed),
      note: 'Excused & unexcused',
    },
    {
      label: 'Overall Attendance',
      value: `${SEMESTER_SUMMARY.overallAttendance}%`,
      note: 'Exceeds 75% requirement',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Attendance
          </h1>
          <p className="mt-1 text-sm text-slate-600 sm:text-base">
            Track your attendance across all subjects.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onDownloadReport(filteredRecords.length, selectedSubject)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1e3a8a]/90 whitespace-nowrap shrink-0"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download Report
        </button>
      </section>

      {/* Attendance Summary Cards */}
      <section
        aria-label="Attendance summary metrics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {summaryCards.map((card, index) => (
          <div
            key={card.label}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <p className="text-sm font-medium text-slate-500">{card.label}</p>
            <p
              className={`mt-2 font-display text-2xl font-bold tracking-tight tabular-nums sm:text-3xl ${
                index === 3 ? 'text-[#1E3A8A]' : 'text-slate-900'
              }`}
            >
              {card.value}
            </p>
            <p className="mt-2 text-xs text-slate-500">{card.note}</p>
          </div>
        ))}
      </section>

      {/* Filters and Search */}
      <section
        aria-label="Attendance filters and search"
        className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          {/* Search subjects / faculty */}
          <div className="md:col-span-4">
            <label
              htmlFor="attendance-search"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Search Subjects or Faculty
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="attendance-search"
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search Data Structures, faculty..."
                className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
              />
            </div>
          </div>

          {/* Subject selection dropdown */}
          <div className="md:col-span-3">
            <label
              htmlFor="subject-select"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Subject
            </label>
            <select
              id="subject-select"
              value={selectedSubject}
              onChange={(e) => {
                setSelectedSubject(e.target.value);
                setCurrentPage(1);
              }}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
            >
              <option value="all">All Subjects (6)</option>
              {SUBJECT_ATTENDANCE_LIST.map((subj) => (
                <option key={subj.id} value={subj.name}>
                  {subj.name} ({subj.percentage}%)
                </option>
              ))}
            </select>
          </div>

          {/* Date Range Filter */}
          <div className="md:col-span-2">
            <label
              htmlFor="start-date"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              From Date
            </label>
            <input
              id="start-date"
              type="date"
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
                setCurrentPage(1);
              }}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-900 tabular-nums focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="end-date"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              To Date
            </label>
            <input
              id="end-date"
              type="date"
              value={endDate}
              onChange={(e) => {
                setEndDate(e.target.value);
                setCurrentPage(1);
              }}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-900 tabular-nums focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
            />
          </div>

          {/* Reset Filters */}
          <div className="flex items-end md:col-span-1">
            <button
              type="button"
              onClick={resetAllFilters}
              disabled={!hasActiveFilters}
              aria-label="Reset attendance filters"
              className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="md:hidden xl:inline">Reset</span>
            </button>
          </div>
        </div>
      </section>

      {/* Subject-wise Attendance Details */}
      <section
        id="subject-attendance-details"
        className="space-y-4 pt-2"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Subject-wise Attendance Details
            </h2>
            <p className="text-xs text-slate-500">
              Thresholds: Green above 90% · Orange 75% to 90% · Red below 75%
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

        {filteredSubjects.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-white p-6 text-center">
            <p className="text-sm font-medium text-slate-700">
              No subjects match &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-2 text-xs font-semibold text-[#3B82F6] hover:text-[#1E3A8A]"
            >
              Show all subjects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredSubjects.map((subject) => {
              const meta = getAttendanceThresholdMeta(subject.percentage);
              return (
                <div
                  key={subject.id}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-slate-500">
                        {subject.code} · {subject.credits} Credits
                      </p>
                      <h3 className="mt-0.5 truncate text-sm font-semibold text-slate-900">
                        {subject.name}
                      </h3>
                      <p className="mt-0.5 truncate text-xs text-slate-500">
                        {subject.facultyName}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-display text-lg font-bold text-slate-900 tabular-nums">
                        {subject.percentage}%
                      </p>
                      <p className={`text-[11px] font-medium ${meta.textColorClass}`}>
                        {meta.label}
                      </p>
                    </div>
                  </div>

                  <div
                    className="mt-3.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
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

                  <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500">
                    <span>{subject.scheduleSummary}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSubject(
                          selectedSubject === subject.name ? 'all' : subject.name,
                        );
                        setCurrentPage(1);
                      }}
                      className="font-semibold text-[#3B82F6] hover:text-[#1E3A8A] whitespace-nowrap shrink-0"
                    >
                      {selectedSubject === subject.name ? 'Show all' : 'Filter table'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Attendance History Table */}
      <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Attendance History
            </h2>
            <p className="text-xs text-slate-500 tabular-nums">
              {pagination.totalItems === 0
                ? '0 matching sessions'
                : `Showing ${pagination.startIndex}–${pagination.endIndex} of ${pagination.totalItems} records`}
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 self-start rounded-lg bg-slate-100 p-1"
            role="group"
            aria-label="Filter by attendance status"
          >
            {(['All', 'Present', 'Absent'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => {
                  setStatusFilter(status);
                  setCurrentPage(1);
                }}
                aria-pressed={statusFilter === status}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  statusFilter === status
                    ? 'bg-white text-[#1E3A8A] shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {pagination.items.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm font-semibold text-slate-900">
              No attendance records match your current filters.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Try clearing your subject, date range, or search filters to view all 24 records.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1e3a8a]/90"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th scope="col" className="px-5 py-3.5 sm:px-6">
                    Date
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Subject
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Attendance Status
                  </th>
                  <th scope="col" className="px-5 py-3.5 sm:px-6">
                    Faculty Name
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pagination.items.map((record) => {
                  const isPresent = record.status === 'Present';
                  return (
                    <tr
                      key={record.id}
                      className="transition-colors hover:bg-slate-50/80"
                    >
                      <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs text-slate-700 tabular-nums sm:px-6">
                        {formatReadableDate(record.date)}
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-slate-900">{record.subject}</p>
                        <p className="text-xs text-slate-500">{record.topic}</p>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                            isPresent ? 'text-emerald-700' : 'text-red-600'
                          }`}
                        >
                          {isPresent ? (
                            <CheckCircle2
                              className="h-4 w-4 text-[#22C55E]"
                              aria-hidden="true"
                            />
                          ) : (
                            <XCircle
                              className="h-4 w-4 text-[#EF4444]"
                              aria-hidden="true"
                            />
                          )}
                          {record.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-slate-700 sm:px-6">
                        {record.facultyName}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Footer */}
        {pagination.totalItems > 0 && (
          <div className="flex flex-col gap-3 border-t border-slate-200 bg-slate-50/60 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-xs text-slate-600 tabular-nums">
              Page {pagination.currentPage} of {pagination.totalPages}
            </p>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={pagination.currentPage <= 1}
                aria-label="Previous page"
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous
              </button>

              {Array.from({ length: pagination.totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => setCurrentPage(pageNum)}
                  aria-label={`Page ${pageNum}`}
                  aria-current={pagination.currentPage === pageNum ? 'page' : undefined}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border text-xs font-medium tabular-nums transition-colors ${
                    pagination.currentPage === pageNum
                      ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {pageNum}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(pagination.totalPages, p + 1))}
                disabled={pagination.currentPage >= pagination.totalPages}
                aria-label="Next page"
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
