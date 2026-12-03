import { useState } from 'react';
import {
  CheckCircle2,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Compass,
} from 'lucide-react';
import { quizQuestions, skillAreas } from '../data/courseData';

export default function AssessmentView({ progress }) {
  const [mode, setMode] = useState('quiz');
  const [questionIndex, setQuestionIndex] = useState(0);

  const quizAnswers = progress?.quizAnswers || {};
  const setQuizAnswer = progress?.setQuizAnswer || (() => {});
  const resetQuiz = progress?.resetQuiz || (() => {});
  const selfRatings = progress?.selfRatings || {};
  const setSelfRating = progress?.setSelfRating || (() => {});

  const currentQuestion = quizQuestions[questionIndex] || quizQuestions[0];
  const selectedAnswer = quizAnswers[currentQuestion.id];
  const hasAnsweredCurrent = selectedAnswer !== undefined;
  const isCurrentCorrect = selectedAnswer === currentQuestion.correctIndex;

  const answeredCount = quizQuestions.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const correctCount = quizQuestions.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const skillsToReview = skillAreas.filter((area) => {
    const rating = selfRatings[area.id];
    return rating !== undefined && rating <= 3;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Assessment mode"
          className="inline-flex rounded-xl border border-slate-200 bg-white p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'quiz'}
            onClick={() => setMode('quiz')}
            className={`rounded-lg px-4 py-2 text-xs font-medium ${
              mode === 'quiz'
                ? 'bg-[#5F7A61] text-white'
                : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            Scenario Quiz ({answeredCount}/{quizQuestions.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'skills'}
            onClick={() => setMode('skills')}
            className={`rounded-lg px-4 py-2 text-xs font-medium ${
              mode === 'skills'
                ? 'bg-[#5F7A61] text-white'
                : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            Skill Self-Check (5 Areas)
          </button>
        </div>

        {mode === 'quiz' && answeredCount > 0 && (
          <button
            type="button"
            onClick={() => {
              resetQuiz();
              setQuestionIndex(0);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Quiz</span>
          </button>
        )}
      </div>

      {mode === 'quiz' ? (
        <article className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              Question {questionIndex + 1} of {quizQuestions.length}
            </span>
            <span>
              Score so far: {correctCount} / {answeredCount} answered
            </span>
          </div>

          <h2 className="text-base sm:text-lg font-semibold text-slate-800 leading-relaxed">
            {currentQuestion.question}
          </h2>

          <div className="space-y-2.5">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedAnswer === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;

              let optionStyle =
                'bg-[#FAF9F6] border-slate-200 text-slate-700 hover:bg-slate-50';

              if (hasAnsweredCurrent) {
                if (isCorrectOption) {
                  optionStyle =
                    'bg-[#EBF0EC] border-[#5F7A61] text-slate-800 font-medium';
                } else if (isSelected) {
                  optionStyle =
                    'bg-amber-50/80 border-amber-200 text-slate-800';
                } else {
                  optionStyle =
                    'bg-white border-slate-200 text-slate-500 opacity-75';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setQuizAnswer(currentQuestion.id, idx)}
                  className={`w-full flex items-start gap-3 rounded-xl border p-4 text-left text-sm leading-relaxed ${optionStyle}`}
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-xs font-medium">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          {hasAnsweredCurrent && (
            <div
              className={`rounded-xl border p-4 text-sm leading-relaxed ${
                isCurrentCorrect
                  ? 'bg-[#EBF0EC]/80 border-[#D6E2D8] text-slate-800'
                  : 'bg-amber-50/70 border-amber-200 text-slate-800'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold mb-1 text-slate-800">
                <CheckCircle2
                  className={`h-4 w-4 ${
                    isCurrentCorrect ? 'text-[#5F7A61]' : 'text-amber-700'
                  }`}
                />
                <span>
                  {isCurrentCorrect
                    ? 'Good catch'
                    : 'Worth reviewing'}
                </span>
              </div>
              <p className="text-slate-700">{currentQuestion.explanation}</p>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setQuestionIndex((i) => Math.max(0, i - 1))}
              disabled={questionIndex === 0}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setQuestionIndex((i) =>
                  Math.min(quizQuestions.length - 1, i + 1)
                )
              }
              disabled={questionIndex === quizQuestions.length - 1}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D6E2D8] bg-[#EBF0EC] px-3.5 py-2 text-xs font-medium text-[#5F7A61] hover:bg-[#D6E2D8]/70 disabled:opacity-40 disabled:pointer-events-none"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </article>
      ) : (
        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-6">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-slate-800">
                5-Point Skill Self-Assessment
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Rate your confidence from 1 (Need practice) to 5 (Ready to build from scratch). Anything rated 3 or lower will appear in your review guide below.
              </p>
            </div>

            <div className="space-y-4">
              {skillAreas.map((area) => {
                const currentRating = selfRatings[area.id];
                return (
                  <div
                    key={area.id}
                    className="rounded-xl border border-slate-200/80 bg-[#FAF9F6] p-4 space-y-3"
                  >
                    <div className="space-y-1">
                      <h3 className="text-sm font-semibold text-slate-800">
                        {area.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {area.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {[1, 2, 3, 4, 5].map((num) => {
                        const active = currentRating === num;
                        return (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setSelfRating(area.id, num)}
                            aria-pressed={active}
                            className={`h-9 w-9 rounded-lg border text-xs font-semibold ${
                              active
                                ? 'bg-[#5F7A61] text-white border-[#5F7A61]'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-[#EBF0EC]/60'
                            }`}
                          >
                            {num}
                          </button>
                        );
                      })}
                      <span className="ml-2 text-xs text-slate-500">
                        {currentRating
                          ? `Rated ${currentRating}/5`
                          : 'Not rated yet'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-[#D6E2D8] bg-[#EBF0EC]/50 p-6 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#5F7A61]">
              <Compass className="h-4 w-4" />
              <span>Recommended Next Review</span>
            </div>

            {skillsToReview.length === 0 ? (
              <p className="text-sm text-slate-700 leading-relaxed">
                Rate any area at 3 or below to see targeted days and lessons to revisit. If all areas are 4 or 5, you have a solid GHL automation foundation.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {skillsToReview.map((area) => (
                  <li
                    key={area.id}
                    className="rounded-xl border border-[#D6E2D8] bg-white p-3.5 text-sm text-slate-700 space-y-1"
                  >
                    <div className="font-semibold text-slate-800">
                      {area.title} (Rated {selfRatings[area.id]}/5)
                    </div>
                    <div className="text-xs text-slate-600">
                      Revisit Roadmap Days: {area.reviewDays.join(', ')}
                    </div>
                    <div className="text-xs text-slate-600">
                      Lessons: {area.reviewLessons.map((l) => l.title).join(' | ')}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
