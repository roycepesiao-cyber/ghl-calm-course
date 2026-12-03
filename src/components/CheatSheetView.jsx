import { ArrowLeft } from 'lucide-react';
import { conceptTranslation } from '../data/courseData';

export default function CheatSheetView({ currentDayNumber, onBack }) {
  return (
    <article className="space-y-8">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-[13px] font-medium text-slate-700 hover:bg-[#EBF0EC] hover:border-[#D6E2D8] hover:text-[#3F5942] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Day {currentDayNumber}</span>
        </button>
      </div>

      <header className="space-y-3 max-w-[65ch]">
        <h1 className="text-[1.75rem] sm:text-[2rem] font-semibold tracking-[-0.025em] leading-[1.2] text-slate-900">
          Concept Translation Cheat Sheet
        </h1>
        <p className="text-[0.9375rem] text-slate-600 leading-[1.7]">
          Use this quick reference whenever you want to map what you already know in n8n, Make, Zapier, or Google Apps Script to its GoHighLevel (GHL) equivalent.
        </p>
      </header>

      <div className="overflow-x-auto border-t border-slate-200/80 pt-2">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-[13px] font-semibold text-slate-600">
              <th className="py-3.5 pr-4">What you know</th>
              <th className="py-3.5 px-4">GHL equivalent</th>
              <th className="py-3.5 pl-4">How it differs</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/70">
            {conceptTranslation.map((row) => (
              <tr key={row.id} className="align-top">
                <td className="py-4 pr-4">
                  <div className="text-[0.9375rem] font-medium text-slate-900">
                    {row.familiarConcept}
                  </div>
                  <div className="text-[13px] text-slate-500 mt-0.5">{row.familiarTool}</div>
                </td>
                <td className="py-4 px-4 text-[0.9375rem] font-medium text-[#3F5942]">
                  {row.ghlEquivalent}
                </td>
                <td className="py-4 pl-4 text-[0.9375rem] text-slate-700 leading-[1.65]">
                  {row.notes}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}
