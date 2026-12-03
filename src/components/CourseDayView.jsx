import { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import {
  dayCurriculumMap,
  lessons,
  sandboxProjects,
  quizQuestions,
  skillAreas,
} from '../data/courseData';

export default function CourseDayView({
  day,
  dayIndex,
  totalDays,
  progress,
  onSelectDay,
}) {
  const curriculum = dayCurriculumMap[day.id] || {};
  const lesson = curriculum.lessonId
    ? lessons.find((item) => item.id === curriculum.lessonId)
    : null;
  const project = curriculum.projectId
    ? sandboxProjects.find((item) => item.id === curriculum.projectId)
    : null;

  const hasQuiz = Array.isArray(curriculum.quizRange);
  const dayQuestions = hasQuiz
    ? quizQuestions.slice(curriculum.quizRange[0], curriculum.quizRange[1])
    : [];

  const [questionIndex, setQuestionIndex] = useState(0);

  useEffect(() => {
    setQuestionIndex(0);
  }, [day.id]);

  const isDayDone = progress.completedDays.includes(day.id);
  const prevDayId = dayIndex > 0 ? `day-${day.day - 1}` : null;
  const nextDayId = dayIndex < totalDays - 1 ? `day-${day.day + 1}` : null;

  const currentQuestion = dayQuestions[questionIndex] || null;
  const selectedAnswer = currentQuestion ? progress.quizAnswers[currentQuestion.id] : undefined;
  const hasAnswered = typeof selectedAnswer === 'number';
  const isCorrect = hasAnswered && selectedAnswer === currentQuestion.correctIndex;

  const lowRatedSkills = curriculum.includeSelfCheck
    ? skillAreas.filter((skill) => {
        const rating = progress.selfRatings[skill.id];
        return typeof rating === 'number' && rating <= 3;
      })
    : [];

  return (
    <article className="space-y-10">
      {/* Editorial Day Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-[65ch]">
            <h1 className="text-[1.75rem] sm:text-[2rem] font-semibold tracking-[-0.025em] leading-[1.2] text-slate-900">
              {day.title}
            </h1>
            <p className="text-[13px] text-slate-500 tabular-nums">
              Week {day.week} · Day {day.day} of {totalDays} · {day.estimatedTime} · {day.focusTool}
            </p>
          </div>

          <button
            type="button"
            onClick={() => progress.toggleDay(day.id)}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[13px] font-medium transition-colors shrink-0 ${
              isDayDone
                ? 'border-[#D6E2D8] bg-[#EBF0EC] text-[#3F5942]'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {isDayDone ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-[#5F7A61]" />
                <span>Completed</span>
              </>
            ) : (
              <>
                <Circle className="h-4 w-4 text-slate-400" />
                <span>Mark Day Done</span>
              </>
            )}
          </button>
        </div>

        <p className="text-[0.9375rem] text-slate-700 leading-[1.7] max-w-[65ch]">
          {day.summary}
        </p>
      </header>

      {/* Action Checklist */}
      <section className="pt-8 border-t border-slate-200/70 space-y-4">
        <h2 className="text-[1.125rem] font-semibold tracking-[-0.015em] text-slate-900">
          What to do today
        </h2>

        <ul className="space-y-2.5">
          {day.tasks.map((task, idx) => {
            const taskKey = `${day.id}-task-${idx}`;
            const checked = progress.completedTasks.includes(taskKey);
            return (
              <li key={taskKey}>
                <button
                  type="button"
                  onClick={() => progress.toggleTask(taskKey)}
                  className={`w-full flex items-start gap-3.5 rounded-xl border p-4 text-left transition-colors ${
                    checked
                      ? 'border-[#D6E2D8] bg-[#EBF0EC]/60 text-slate-600'
                      : 'border-slate-200/80 bg-white text-slate-800 hover:border-slate-300'
                  }`}
                >
                  <span className="mt-0.5 shrink-0">
                    {checked ? (
                      <CheckCircle2 className="h-5 w-5 text-[#5F7A61]" />
                    ) : (
                      <Circle className="h-5 w-5 text-slate-400" />
                    )}
                  </span>
                  <span
                    className={`text-[0.9375rem] leading-[1.65] max-w-[65ch] ${
                      checked ? 'line-through text-slate-500' : ''
                    }`}
                  >
                    {task}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Core Lesson & 2026 Video Guides */}
      {lesson && (
        <section className="pt-8 border-t border-slate-200/70 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[1.125rem] font-semibold tracking-[-0.015em] text-slate-900">
              {lesson.title}
            </h2>
            <span className="text-[13px] text-slate-500 tabular-nums">{lesson.readTime}</span>
          </div>

          <div className="rounded-xl border border-[#D6E2D8] bg-[#EBF0EC]/60 p-5 space-y-1.5">
            <div className="text-[13px] font-semibold text-[#3F5942]">Key takeaway</div>
            <p className="text-[0.9375rem] text-slate-800 leading-[1.7] max-w-[65ch]">
              {lesson.keyTakeaway}
            </p>
          </div>

          <div className="space-y-6">
            {lesson.sections.map((section, idx) => (
              <div key={idx} className="space-y-2.5 max-w-[65ch]">
                <h3 className="text-[0.9375rem] font-semibold text-slate-900">
                  {section.heading}
                </h3>
                <p className="text-[0.9375rem] text-slate-700 leading-[1.7]">
                  {section.body}
                </p>
                {Array.isArray(section.bullets) && section.bullets.length > 0 && (
                  <ul className="space-y-2 pl-5 pt-1">
                    {section.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="text-[0.9375rem] text-slate-700 leading-[1.7] list-disc marker:text-[#5F7A61]"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {lesson.focusVideo && (
            <div className="pt-4 space-y-3">
              <h3 className="text-[0.9375rem] font-semibold text-slate-900">
                Focus video for this lesson
              </h3>
              <div className="rounded-xl border border-slate-200/80 bg-white p-5 space-y-3">
                <a
                  href={lesson.focusVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 text-[0.9375rem] font-semibold text-[#3F5942] underline decoration-[#D6E2D8] underline-offset-4 hover:decoration-[#3F5942]"
                >
                  <span>{lesson.focusVideo.title}</span>
                  <ExternalLink className="h-4 w-4 shrink-0 mt-1" />
                </a>

                <p className="text-[13px] text-slate-500 tabular-nums">
                  {lesson.focusVideo.channel} · {lesson.focusVideo.publishedDate} · {lesson.focusVideo.duration}
                </p>

                <p className="text-[0.9375rem] text-slate-700 leading-[1.65] max-w-[65ch]">
                  {lesson.focusVideo.whyThisVideo}
                </p>

                <p className="text-[13px] text-slate-600 leading-relaxed max-w-[65ch]">
                  <strong className="font-medium text-slate-800">Channel reputation:</strong>{' '}
                  {lesson.focusVideo.channelReputation}
                </p>

                {Array.isArray(lesson.focusVideo.keyChapters) &&
                  lesson.focusVideo.keyChapters.length > 0 && (
                    <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px]">
                      <span className="font-medium text-slate-700">Jump to:</span>
                      {lesson.focusVideo.keyChapters.map((ch, cIdx) => (
                        <a
                          key={cIdx}
                          href={ch.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#3F5942] underline decoration-[#D6E2D8] underline-offset-4 hover:decoration-[#3F5942] tabular-nums"
                        >
                          <span>{ch.time}</span>
                          <span>{ch.label}</span>
                        </a>
                      ))}
                    </div>
                  )}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Hands-On Sandbox Build */}
      {project && (
        <section className="pt-8 border-t border-slate-200/70 space-y-6">
          <div className="space-y-2 max-w-[65ch]">
            <h2 className="text-[1.125rem] font-semibold tracking-[-0.015em] text-slate-900">
              Sandbox build: {project.title}
            </h2>
            <p className="text-[0.9375rem] text-slate-700 leading-[1.7]">{project.goal}</p>
            <p className="text-[13px] text-slate-500">
              <strong className="font-medium text-slate-700">Tools used:</strong> {project.toolsUsed}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-[0.9375rem] font-semibold text-slate-900">Build steps</h3>
            <ol className="divide-y divide-slate-200/70 border-y border-slate-200/70">
              {project.steps.map((step, sIdx) => (
                <li key={sIdx} className="py-4 space-y-1 max-w-[65ch]">
                  <div className="text-[0.9375rem] font-medium text-slate-900 tabular-nums">
                    {sIdx + 1}. {step.title}
                  </div>
                  <p className="text-[0.9375rem] text-slate-700 leading-[1.7]">
                    {step.instruction}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-xl border border-[#D6E2D8] bg-[#EBF0EC]/50 p-5 space-y-1.5">
            <div className="text-[13px] font-semibold text-[#3F5942]">Expected result</div>
            <p className="text-[0.9375rem] text-slate-800 leading-[1.7] max-w-[65ch]">
              {project.expectedResult}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-[0.9375rem] font-semibold text-slate-900">Done criteria</h3>
            <ul className="space-y-2.5">
              {project.criteria.map((criterion) => {
                const checked = progress.completedCriteria.includes(criterion.id);
                return (
                  <li key={criterion.id}>
                    <button
                      type="button"
                      onClick={() => progress.toggleCriterion(criterion.id)}
                      className={`w-full flex items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                        checked
                          ? 'border-[#D6E2D8] bg-[#EBF0EC]/60 text-slate-600'
                          : 'border-slate-200/80 bg-white text-slate-800 hover:border-slate-300'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">
                        {checked ? (
                          <CheckCircle2 className="h-5 w-5 text-[#5F7A61]" />
                        ) : (
                          <Circle className="h-5 w-5 text-slate-400" />
                        )}
                      </span>
                      <span
                        className={`text-[0.9375rem] leading-[1.65] max-w-[65ch] ${
                          checked ? 'line-through text-slate-500' : ''
                        }`}
                      >
                        {criterion.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* Knowledge Check (Day 7 & Day 14) */}
      {hasQuiz && currentQuestion && (
        <section className="pt-8 border-t border-slate-200/70 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[1.125rem] font-semibold tracking-[-0.015em] text-slate-900">
              {curriculum.quizTitle}
            </h2>
            <button
              type="button"
              onClick={progress.resetQuiz}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-[13px] font-medium text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset quiz</span>
            </button>
          </div>

          <div className="space-y-4">
            <div className="text-[13px] font-medium text-slate-500 tabular-nums">
              Question {questionIndex + 1} of {dayQuestions.length}
            </div>
            <p className="text-[0.9375rem] font-medium text-slate-900 leading-[1.7] max-w-[65ch]">
              {currentQuestion.question}
            </p>

            <div className="space-y-2.5">
              {currentQuestion.options.map((option, optIdx) => {
                const isSelected = selectedAnswer === optIdx;
                const isRightOption = optIdx === currentQuestion.correctIndex;

                let optionClasses =
                  'border-slate-200/80 bg-white text-slate-800 hover:border-slate-300';
                if (hasAnswered) {
                  if (isRightOption) {
                    optionClasses = 'border-[#5F7A61] bg-[#EBF0EC] text-slate-900';
                  } else if (isSelected) {
                    optionClasses = 'border-amber-300 bg-amber-50 text-amber-900';
                  } else {
                    optionClasses = 'border-slate-200/60 bg-white/60 text-slate-500';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => progress.setQuizAnswer(currentQuestion.id, optIdx)}
                    className={`w-full rounded-xl border p-4 text-left text-[0.9375rem] leading-[1.65] transition-colors ${optionClasses}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <div
                className={`rounded-xl border p-4 text-[0.9375rem] leading-[1.7] max-w-[65ch] ${
                  isCorrect
                    ? 'border-[#D6E2D8] bg-[#EBF0EC]/70 text-slate-800'
                    : 'border-amber-200 bg-amber-50/80 text-amber-900'
                }`}
              >
                <p className="text-[13px] font-semibold mb-1">
                  {isCorrect ? 'Correct' : 'Worth reviewing'}
                </p>
                <p>{currentQuestion.explanation}</p>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                disabled={questionIndex === 0}
                onClick={() => setQuestionIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-[13px] font-medium text-slate-700 disabled:opacity-40 hover:bg-slate-50"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Previous question</span>
              </button>

              <button
                type="button"
                disabled={questionIndex === dayQuestions.length - 1}
                onClick={() => setQuestionIndex((i) => Math.min(dayQuestions.length - 1, i + 1))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-[13px] font-medium text-slate-700 disabled:opacity-40 hover:bg-slate-50"
              >
                <span>Next question</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Final 5-Point Skill Readiness Check (Day 14) */}
      {curriculum.includeSelfCheck && (
        <section className="pt-8 border-t border-slate-200/70 space-y-5">
          <div className="space-y-1.5 max-w-[65ch]">
            <h2 className="text-[1.125rem] font-semibold tracking-[-0.015em] text-slate-900">
              Rate your confidence (1 to 5)
            </h2>
            <p className="text-[0.9375rem] text-slate-600 leading-[1.7]">
              Rate each area honestly. Anything rated 3 or lower will show direct links to review.
            </p>
          </div>

          <div className="space-y-3">
            {skillAreas.map((skill) => {
              const currentRating = progress.selfRatings[skill.id];
              return (
                <div
                  key={skill.id}
                  className="rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5 space-y-3"
                >
                  <div className="max-w-[65ch]">
                    <div className="text-[0.9375rem] font-semibold text-slate-900">
                      {skill.title}
                    </div>
                    <p className="text-[13px] text-slate-600 mt-1 leading-relaxed">
                      {skill.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {[1, 2, 3, 4, 5].map((num) => {
                      const active = currentRating === num;
                      return (
                        <button
                          key={num}
                          type="button"
                          onClick={() => progress.setSelfRating(skill.id, num)}
                          className={`h-9 w-9 rounded-lg border text-[13px] font-semibold tabular-nums transition-colors ${
                            active
                              ? 'border-[#5F7A61] bg-[#5F7A61] text-white'
                              : 'border-slate-200 bg-[#FAF9F6] text-slate-700 hover:bg-[#EBF0EC]'
                          }`}
                        >
                          {num}
                        </button>
                      );
                    })}
                    <span className="text-[13px] text-slate-500 ml-1 tabular-nums">
                      {currentRating ? `Rated ${currentRating}/5` : 'Not rated yet'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {lowRatedSkills.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5 space-y-3">
              <div className="text-[0.9375rem] font-semibold text-amber-900">
                Recommended review
              </div>
              <p className="text-[13px] text-amber-900/90 leading-relaxed">
                Jump directly back to the days below to strengthen any area rated 3 or lower:
              </p>
              <div className="space-y-2.5">
                {lowRatedSkills.map((skill) => (
                  <div key={skill.id} className="flex flex-wrap items-center gap-2">
                    <span className="text-[13px] font-medium text-amber-900">
                      {skill.title}:
                    </span>
                    {skill.reviewDays.map((dayNum) => (
                      <button
                        key={dayNum}
                        type="button"
                        onClick={() => onSelectDay(`day-${dayNum}`)}
                        className="rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-[13px] font-medium text-amber-900 hover:bg-amber-100"
                      >
                        Jump to Day {dayNum}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Bottom Linear Navigation Bar */}
      <nav
        aria-label="Day navigation"
        className="flex flex-wrap items-center justify-between gap-4 pt-8 border-t border-slate-200/70 pb-6"
      >
        <div>
          {prevDayId && (
            <button
              type="button"
              onClick={() => onSelectDay(prevDayId)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous Day</span>
            </button>
          )}
        </div>

        <div>
          {nextDayId ? (
            <button
              type="button"
              onClick={() => {
                progress.markDayComplete(day.id);
                onSelectDay(nextDayId);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#5F7A61] px-5 py-2.5 text-[13px] font-medium text-white hover:bg-[#4e6650] transition-colors"
            >
              <span>Mark Complete &amp; Continue to Day {day.day + 1}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => progress.toggleDay(day.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-[13px] font-medium transition-colors ${
                isDayDone
                  ? 'border border-[#D6E2D8] bg-[#EBF0EC] text-[#3F5942]'
                  : 'bg-[#5F7A61] text-white hover:bg-[#4e6650]'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{isDayDone ? 'Course Completed' : 'Mark Course Complete'}</span>
            </button>
          )}
        </div>
      </nav>
    </article>
  );
}
