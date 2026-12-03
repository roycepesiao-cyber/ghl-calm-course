import { useState } from 'react';
import { Check, Clock, Wrench, ArrowLeftRight } from 'lucide-react';
import { roadmapDays, conceptTranslation } from '../data/courseData';

export default function RoadmapView({ progress }) {
  const [selectedDayNum, setSelectedDayNum] = useState(1);

  const completedDays = progress?.completedDays || [];
  const toggleDay = progress?.toggleDay || (() => {});

  const currentDay =
    roadmapDays.find((item) => item.day === selectedDayNum) || roadmapDays[0];
  const isCompleted = completedDays.includes(currentDay.id);

  return (
    <div className="space-y-8">
      <section aria-label="14-day selector" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-medium text-slate-600">
            Select a day ({completedDays.length} of {roadmapDays.length} completed)
          </p>
          <span className="text-xs text-slate-500">
            Week {currentDay.week} of 2
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {roadmapDays.map((item) => {
            const active = item.day === currentDay.day;
            const done = completedDays.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedDayNum(item.day)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium border ${
                  active
                    ? 'bg-[#5F7A61] text-white border-[#5F7A61]'
                    : done
                    ? 'bg-[#EBF0EC] text-[#5F7A61] border-[#D6E2D8] hover:bg-[#D6E2D8]/60'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span>Day {item.day}</span>
                {done && <Check className="h-3 w-3 shrink-0" />}
              </button>
            );
          })}
        </div>
      </section>

      <article className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium uppercase tracking-wider text-[#5F7A61]">
              Week {currentDay.week} · Day {currentDay.day}
            </p>
            <h2 className="text-xl font-semibold text-slate-800">
              {currentDay.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => toggleDay(currentDay.id)}
            aria-pressed={isCompleted}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium ${
              isCompleted
                ? 'bg-[#EBF0EC] text-[#5F7A61] border-[#D6E2D8]'
                : 'bg-[#FAF9F6] text-slate-700 border-slate-200 hover:bg-[#EBF0EC]/60'
            }`}
          >
            <span
              className={`flex h-4 w-4 items-center justify-center rounded border ${
                isCompleted
                  ? 'bg-[#5F7A61] border-[#5F7A61] text-white'
                  : 'border-slate-300 bg-white'
              }`}
            >
              {isCompleted && <Check className="h-3 w-3" />}
            </span>
            <span>{isCompleted ? 'Completed' : 'Mark Day Done'}</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-4 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#5F7A61]" />
            {currentDay.estimatedTime}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Wrench className="h-3.5 w-3.5 text-[#5F7A61]" />
            {currentDay.focusTool}
          </span>
        </div>

        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          {currentDay.summary}
        </p>

        <div className="space-y-3 pt-2">
          <h3 className="text-sm font-semibold text-slate-800">
            Today&apos;s Focus Steps
          </h3>
          <ul className="space-y-2.5">
            {currentDay.tasks.map((task, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-xl bg-[#FAF9F6] border border-slate-200/70 p-3.5 text-sm text-slate-700 leading-relaxed"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EBF0EC] text-xs font-semibold text-[#5F7A61]">
                  {idx + 1}
                </span>
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setSelectedDayNum((d) => Math.max(1, d - 1))}
            disabled={currentDay.day === 1}
            className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none"
          >
            Previous Day
          </button>
          <button
            type="button"
            onClick={() => setSelectedDayNum((d) => Math.min(roadmapDays.length, d + 1))}
            disabled={currentDay.day === roadmapDays.length}
            className="rounded-xl border border-[#D6E2D8] bg-[#EBF0EC] px-3.5 py-2 text-xs font-medium text-[#5F7A61] hover:bg-[#D6E2D8]/70 disabled:opacity-40 disabled:pointer-events-none"
          >
            Next Day
          </button>
        </div>
      </article>

      <section
        aria-label="Concept translation table"
        className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-4"
      >
        <div className="flex items-center gap-2">
          <ArrowLeftRight className="h-4 w-4 text-[#5F7A61]" />
          <h2 className="text-base font-semibold text-slate-800">
            Concept Translation: n8n / Make / Zapier / Apps Script to GHL
          </h2>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">
          Use this reference table to map tools you already know to their GoHighLevel equivalents.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                <th className="py-3 pr-4 font-medium">Familiar Concept</th>
                <th className="py-3 pr-4 font-medium">GHL Equivalent</th>
                <th className="py-3 font-medium">Practical Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {conceptTranslation.map((row) => (
                <tr key={row.id} className="align-top">
                  <td className="py-3.5 pr-4">
                    <div className="font-medium text-slate-800">
                      {row.familiarConcept}
                    </div>
                    <div className="text-xs text-slate-500">{row.familiarTool}</div>
                  </td>
                  <td className="py-3.5 pr-4 font-medium text-[#5F7A61]">
                    {row.ghlEquivalent}
                  </td>
                  <td className="py-3.5 text-slate-600 leading-relaxed">
                    {row.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
