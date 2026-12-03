import { useState } from 'react';
import { BookOpen, PlayCircle, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { lessons } from '../data/courseData';

export default function LessonsView({ progress: _progress }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const currentLesson = lessons[selectedIndex] || lessons[0];

  return (
    <div className="space-y-8">
      <section aria-label="Lesson selector" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-slate-600">
            Choose a lesson ({selectedIndex + 1} of {lessons.length})
          </p>
          <span className="text-xs text-slate-500">{currentLesson.readTime}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {lessons.map((lesson, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-pressed={active}
                className={`rounded-xl border px-3 py-1.5 text-xs font-medium ${
                  active
                    ? 'bg-[#5F7A61] text-white border-[#5F7A61]'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                Lesson {idx + 1}
              </button>
            );
          })}
        </div>
      </section>

      <article className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-6">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#EBF0EC] px-2.5 py-1 text-xs font-medium text-[#5F7A61]">
            <BookOpen className="h-3.5 w-3.5" />
            {currentLesson.category}
          </span>
          <h2 className="text-xl font-semibold text-slate-800">
            {currentLesson.title}
          </h2>
        </div>

        <div className="rounded-xl border border-[#D6E2D8] bg-[#EBF0EC]/60 p-4 text-sm text-slate-800 leading-relaxed">
          <span className="font-semibold text-[#5F7A61]">Key takeaway: </span>
          {currentLesson.keyTakeaway}
        </div>

        <div className="space-y-6">
          {currentLesson.sections.map((section, idx) => (
            <div key={idx} className="space-y-2.5">
              <h3 className="text-base font-semibold text-slate-800">
                {section.heading}
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {section.body}
              </p>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2 pt-1">
                  {section.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5F7A61]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="space-y-3 pt-4 border-t border-slate-100">
          <h3 className="text-sm font-semibold text-slate-800">
            Verified 2026 Video Tutorials
          </h3>
          <div className="space-y-3">
            {currentLesson.tutorials.map((tut) => (
              <a
                key={tut.url}
                href={tut.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-[#FAF9F6] p-4 hover:border-[#5F7A61] hover:bg-[#EBF0EC]/40"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <PlayCircle className="h-5 w-5 shrink-0 text-[#5F7A61] mt-0.5" />
                  <div className="space-y-1 min-w-0">
                    <div className="text-sm font-semibold text-slate-800 leading-snug">
                      {tut.title}
                    </div>
                    <div className="text-xs text-slate-500">
                      Channel: {tut.channel}
                    </div>
                    <div className="text-xs text-slate-600 leading-relaxed">
                      Covers: {tut.focus}
                    </div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 mt-1" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setSelectedIndex((i) => Math.max(0, i - 1))}
            disabled={selectedIndex === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Previous Lesson</span>
          </button>
          <button
            type="button"
            onClick={() =>
              setSelectedIndex((i) => Math.min(lessons.length - 1, i + 1))
            }
            disabled={selectedIndex === lessons.length - 1}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D6E2D8] bg-[#EBF0EC] px-3.5 py-2 text-xs font-medium text-[#5F7A61] hover:bg-[#D6E2D8]/70 disabled:opacity-40 disabled:pointer-events-none"
          >
            <span>Next Lesson</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </article>
    </div>
  );
}
