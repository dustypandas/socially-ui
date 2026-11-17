import { useState } from 'react';
import { Overlay } from '@src/components';
import './editor-datetime-overlay.css';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const TIME_START_MINUTES = 9 * 60;
const TIME_END_MINUTES = 22 * 60;
const TIME_STEP_MINUTES = 30;
const DEFAULT_TIME = '19:00';
const TIME_OPTIONS = buildTimeOptions();

type Draft = {
  visibleMonth: Date;
  selectedDay: Date;
  time: string;
};

type EventDateTimeOverlayProps = {
  isOpen: boolean;
  value: string;
  onClose: () => void;
  onSet: (value: string) => void;
};

export function EventDateTimeOverlay({
  isOpen,
  value,
  onClose,
  onSet,
}: EventDateTimeOverlayProps) {
  const [draft, setDraft] = useState<Draft>(() => draftFromValue(value));
  const [wasOpen, setWasOpen] = useState(isOpen);

  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) {
      setDraft(draftFromValue(value));
    }
  }

  const monthLabel = draft.visibleMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
  const days = getMonthDays(draft.visibleMonth);
  const availableTimes = timeOptionsFor(draft.selectedDay);
  const selectedTime = availableTimes.includes(draft.time)
    ? draft.time
    : availableTimes[0] ?? draft.time;
  const selectionIsPast = availableTimes.length === 0
    || isPastDateTime(draft.selectedDay, selectedTime);

  const shiftMonth = (delta: number) => {
    setDraft(current => ({
      ...current,
      visibleMonth: new Date(
        current.visibleMonth.getFullYear(),
        current.visibleMonth.getMonth() + delta,
        1,
      ),
    }));
  };

  function handleSet() {
    if (selectionIsPast) return;
    const [hours, minutes] = selectedTime.split(':').map(Number);
    const next = new Date(
      draft.selectedDay.getFullYear(),
      draft.selectedDay.getMonth(),
      draft.selectedDay.getDate(),
      hours,
      minutes,
    );
    if (next.getTime() < Date.now()) return;
    onSet(formatLocalDateTime(next));
  }

  return (
    <Overlay isOpen={isOpen} onClose={onClose} title="Date & Time">
      <div className="editor-datetime-overlay">
        <div className="editor-datetime-overlay__month">
          <button
            type="button"
            className="editor-datetime-overlay__nav"
            onClick={() => shiftMonth(-1)}
          >
            Prev
          </button>
          <div className="editor-datetime-overlay__month-label">{monthLabel}</div>
          <button
            type="button"
            className="editor-datetime-overlay__nav"
            onClick={() => shiftMonth(1)}
          >
            Next
          </button>
        </div>
        <div className="editor-datetime-overlay__weekdays">
          {WEEKDAYS.map(weekday => (
            <div key={weekday} className="editor-datetime-overlay__weekday">{weekday}</div>
          ))}
        </div>
        <div className="editor-datetime-overlay__days">
          {days.map((day, index) => (
            day ? (
              <button
                key={day.getTime()}
                type="button"
                className={[
                  'editor-datetime-overlay__day',
                  isSameDay(day, draft.selectedDay) && 'editor-datetime-overlay__day--selected',
                ].filter(Boolean).join(' ')}
                disabled={isBeforeToday(day)}
                onClick={() => setDraft(current => ({ ...current, selectedDay: day }))}
              >
                {day.getDate()}
              </button>
            ) : (
              <span key={`empty-${index}`} />
            )
          ))}
        </div>
        <div className="editor-datetime-overlay__time">
          <span className="editor-datetime-overlay__time-label">Time:</span>
          <select
            className="editor-datetime-overlay__select"
            value={selectedTime}
            onChange={event => setDraft(current => ({
              ...current,
              time: event.target.value,
            }))}
          >
            {availableTimes.map(time => (
              <option key={time} value={time}>{time}</option>
            ))}
          </select>
        </div>
        <button
          type="button"
          className="editor-datetime-overlay__set"
          disabled={selectionIsPast}
          onClick={handleSet}
        >
          Set Date & Time
        </button>
      </div>
    </Overlay>
  );
}

export function formatReadableStartTime(value: string): string {
  const date = parseLocalDateTime(value);
  if (!date) {
    return '';
  }

  const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });
  const month = date.toLocaleDateString('en-US', { month: 'short' });
  const time = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).toLowerCase().replace(/\s/g, '');

  return `${weekday} ${month} ${date.getDate()}, ${time}`;
}

function draftFromValue(value: string): Draft {
  const parsed = parseLocalDateTime(value) ?? tomorrowAtDefaultTime();
  return {
    visibleMonth: startOfMonth(parsed),
    selectedDay: new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate()),
    time: `${pad(parsed.getHours())}:${pad(parsed.getMinutes())}`,
  };
}

function tomorrowAtDefaultTime(): Date {
  const tomorrow = new Date();
  const [hours, minutes] = DEFAULT_TIME.split(':').map(Number);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(hours, minutes, 0, 0);
  return tomorrow;
}

function buildTimeOptions(): string[] {
  const options: string[] = [];
  for (
    let minutes = TIME_START_MINUTES;
    minutes <= TIME_END_MINUTES;
    minutes += TIME_STEP_MINUTES
  ) {
    options.push(`${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`);
  }
  return options;
}

function parseLocalDateTime(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(value);
  if (!match) {
    return null;
  }

  const date = new Date(
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3]),
    Number(match[4]),
    Number(match[5]),
  );
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatLocalDateTime(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function getMonthDays(month: Date): Array<Date | null> {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const leading = new Date(year, monthIndex, 1).getDay();
  const count = new Date(year, monthIndex + 1, 0).getDate();
  const days: Array<Date | null> = Array.from({ length: leading }, () => null);

  for (let day = 1; day <= count; day += 1) {
    days.push(new Date(year, monthIndex, day));
  }

  return days;
}

function timeOptionsFor(day: Date): string[] {
  if (!isSameDay(day, new Date())) return TIME_OPTIONS;
  const now = new Date();
  return TIME_OPTIONS.filter(time => !isPastDateTime(day, time, now));
}

function isBeforeToday(day: Date, now = new Date()): boolean {
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startDay = new Date(day.getFullYear(), day.getMonth(), day.getDate());
  return startDay.getTime() < startToday.getTime();
}

function isPastDateTime(day: Date, time: string, now = new Date()): boolean {
  const [hours, minutes] = time.split(':').map(Number);
  const next = new Date(day.getFullYear(), day.getMonth(), day.getDate(), hours, minutes);
  return next.getTime() < now.getTime();
}

function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear()
    && a.getMonth() === b.getMonth()
    && a.getDate() === b.getDate();
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}
