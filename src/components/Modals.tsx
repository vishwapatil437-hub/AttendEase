import { Calendar, Check, Clock, MapPin, User, X } from 'lucide-react';
import { STUDENT_PROFILE, WEEKLY_TIMETABLE } from '../data/attendanceData';

interface TimetableModalProps {
  open: boolean;
  onClose: () => void;
}

export function TimetableModal({ open, onClose }: TimetableModalProps) {
  if (!open) return null;

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="timetable-modal-title"
    >
      <div className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="timetable-modal-title" className="text-lg font-semibold text-slate-900">
              Weekly Class Timetable
            </h2>
            <p className="text-xs text-slate-500">
              {STUDENT_PROFILE.name} · {STUDENT_PROFILE.semester} · {STUDENT_PROFILE.program}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close timetable"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-[#1E3A8A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-5">
          {days.map((day) => {
            const slots = WEEKLY_TIMETABLE.filter((s) => s.day === day);
            return (
              <div key={day} className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#1E3A8A]">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{day}</span>
                </div>
                <div className="divide-y divide-slate-100 rounded-lg border border-slate-200 bg-slate-50/50">
                  {slots.map((slot) => (
                    <div
                      key={`${day}-${slot.code}-${slot.time}`}
                      className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {slot.subject}{' '}
                          <span className="font-mono text-xs font-normal text-slate-500">
                            ({slot.code})
                          </span>
                        </p>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                          <span className="inline-flex items-center gap-1">
                            <User className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                            {slot.facultyName}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                            {slot.room}
                          </span>
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-700 tabular-nums shrink-0">
                        <Clock className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
                        {slot.time}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-end border-t border-slate-200 bg-slate-50 px-6 py-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#1E3A8A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1e3a8a]/90 whitespace-nowrap shrink-0"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  thresholdTarget: number;
  emailAlerts: boolean;
  weeklyDigest: boolean;
  onSave: (prefs: { thresholdTarget: number; emailAlerts: boolean; weeklyDigest: boolean }) => void;
}

export function SettingsModal({
  open,
  onClose,
  thresholdTarget,
  emailAlerts,
  weeklyDigest,
  onSave,
}: SettingsModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
    >
      <div className="w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="settings-modal-title" className="text-lg font-semibold text-slate-900">
              Account & Attendance Preferences
            </h2>
            <p className="text-xs text-slate-500">
              {STUDENT_PROFILE.name} · {STUDENT_PROFILE.email}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const nextTarget = Number(formData.get('thresholdTarget') || 90);
            const nextAlerts = formData.get('emailAlerts') === 'on';
            const nextDigest = formData.get('weeklyDigest') === 'on';
            onSave({
              thresholdTarget: nextTarget,
              emailAlerts: nextAlerts,
              weeklyDigest: nextDigest,
            });
            onClose();
          }}
          className="space-y-5 p-6"
        >
          <div>
            <label
              htmlFor="thresholdTarget"
              className="block text-sm font-medium text-slate-800"
            >
              Personal Attendance Goal (%)
            </label>
            <select
              id="thresholdTarget"
              name="thresholdTarget"
              defaultValue={String(thresholdTarget)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
            >
              <option value="75">75% (University Minimum)</option>
              <option value="85">85% (Good Standing)</option>
              <option value="90">90% (Dean&apos;s List Target)</option>
              <option value="95">95% (Honors Target)</option>
            </select>
          </div>

          <div className="space-y-3 border-t border-slate-100 pt-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="emailAlerts"
                defaultChecked={emailAlerts}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1E3A8A] focus:ring-[#3B82F6]"
              />
              <span className="text-sm text-slate-700">
                <span className="block font-medium text-slate-900">Low-attendance alerts</span>
                <span className="text-xs text-slate-500">
                  Notify when any subject drops below 90%.
                </span>
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="weeklyDigest"
                defaultChecked={weeklyDigest}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1E3A8A] focus:ring-[#3B82F6]"
              />
              <span className="text-sm text-slate-700">
                <span className="block font-medium text-slate-900">Weekly summary digest</span>
                <span className="text-xs text-slate-500">
                  Receive Friday attendance summary for {STUDENT_PROFILE.semester}.
                </span>
              </span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1e3a8a]/90 whitespace-nowrap shrink-0"
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              Save Preferences
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
