import { useState } from 'react';
import { Check, Wrench, Sparkles } from 'lucide-react';
import { sandboxProjects } from '../data/courseData';

export default function ProjectsView({ progress }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const completedCriteria = progress?.completedCriteria || [];
  const toggleCriterion = progress?.toggleCriterion || (() => {});

  const currentProject = sandboxProjects[selectedIndex] || sandboxProjects[0];
  const doneCount = currentProject.criteria.filter((c) =>
    completedCriteria.includes(c.id)
  ).length;

  return (
    <div className="space-y-8">
      <section aria-label="Sandbox project switcher" className="space-y-3">
        <p className="text-sm font-medium text-slate-600">
          Select a sandbox build ({doneCount} of {currentProject.criteria.length} criteria checked)
        </p>
        <div className="flex flex-wrap gap-2">
          {sandboxProjects.map((project, idx) => {
            const active = idx === selectedIndex;
            const projectDone = project.criteria.every((c) =>
              completedCriteria.includes(c.id)
            );
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium ${
                  active
                    ? 'bg-[#5F7A61] text-white border-[#5F7A61]'
                    : projectDone
                    ? 'bg-[#EBF0EC] text-[#5F7A61] border-[#D6E2D8] hover:bg-[#D6E2D8]/60'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span>Build {project.number}</span>
                {projectDone && <Check className="h-3 w-3 shrink-0" />}
              </button>
            );
          })}
        </div>
      </section>

      <article className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#5F7A61]">
            <Wrench className="h-3.5 w-3.5" />
            <span>Sandbox Project {currentProject.number}</span>
          </div>
          <h2 className="text-xl font-semibold text-slate-800">
            {currentProject.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            {currentProject.goal}
          </p>
          <p className="text-xs text-slate-500">
            Tools used: {currentProject.toolsUsed}
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-800">
            Step-by-Step Build Instructions
          </h3>
          <ol className="space-y-3">
            {currentProject.steps.map((step, idx) => (
              <li
                key={idx}
                className="rounded-xl border border-slate-200/80 bg-[#FAF9F6] p-4 space-y-1"
              >
                <div className="text-sm font-semibold text-slate-800">
                  {idx + 1}. {step.title}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {step.instruction}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-xl border border-[#D6E2D8] bg-[#EBF0EC]/60 p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#5F7A61]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Expected Result</span>
          </div>
          <p className="text-sm text-slate-800 leading-relaxed">
            {currentProject.expectedResult}
          </p>
        </div>

        <div className="space-y-3 pt-2 border-t border-slate-100">
          <h3 className="text-sm font-semibold text-slate-800">
            Done Criteria ({doneCount}/{currentProject.criteria.length})
          </h3>
          <div className="space-y-2">
            {currentProject.criteria.map((criterion) => {
              const checked = completedCriteria.includes(criterion.id);
              return (
                <button
                  key={criterion.id}
                  type="button"
                  onClick={() => toggleCriterion(criterion.id)}
                  aria-pressed={checked}
                  className={`w-full flex items-start gap-3 rounded-xl border p-3.5 text-left text-sm ${
                    checked
                      ? 'bg-[#EBF0EC]/70 border-[#D6E2D8] text-slate-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      checked
                        ? 'bg-[#5F7A61] border-[#5F7A61] text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {checked && <Check className="h-3 w-3" />}
                  </span>
                  <span className="leading-relaxed">{criterion.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </article>
    </div>
  );
}
