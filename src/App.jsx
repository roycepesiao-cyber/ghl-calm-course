import { useState, useRef } from 'react';
import {
  CheckCircle2,
  Circle,
  PanelLeftClose,
  PanelLeftOpen,
  Maximize2,
  Minimize2,
  BookMarked,
  Menu,
  X,
} from 'lucide-react';
import { useProgress } from './hooks/useProgress';
import { roadmapDays } from './data/courseData';
import CourseDayView from './components/CourseDayView';
import CheatSheetView from './components/CheatSheetView';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [showCheatSheet, setShowCheatSheet] = useState(false);
  const mainRef = useRef(null);
  const progress = useProgress();

  const currentIndex = Math.max(
    0,
    roadmapDays.findIndex((day) => day.id === progress.currentDayId)
  );
  const activeDay = roadmapDays[currentIndex] || roadmapDays[0];

  const week1Days = roadmapDays.filter((day) => day.week === 1);
  const week2Days = roadmapDays.filter((day) => day.week === 2);

  const completedCount = progress.completedDays.length;
  const progressPercent = Math.round((completedCount / roadmapDays.length) * 100);

  const handleSelectDay = (dayId) => {
    progress.setCurrentDayId(dayId);
    setShowCheatSheet(false);
    setMobileMenuOpen(false);
    mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderWeekGroup = (label, days, isExpanded) => (
    <div className="space-y-1">
      {isExpanded && (
        <div className="px-3 pt-4 pb-1.5 text-[13px] font-medium text-slate-500">
          {label}
        </div>
      )}
      {days.map((day) => {
        const isActive = !showCheatSheet && activeDay.id === day.id;
        const isDone = progress.completedDays.includes(day.id);

        return (
          <button
            key={day.id}
            type="button"
            onClick={() => handleSelectDay(day.id)}
            title={!isExpanded ? `Day ${day.day}: ${day.title}` : undefined}
            aria-current={isActive ? 'page' : undefined}
            className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] tabular-nums transition-colors ${
              isActive
                ? 'bg-[#EBF0EC] text-[#3F5942] border border-[#D6E2D8] font-semibold'
                : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 border border-transparent'
            }`}
          >
            <span className="shrink-0">
              {isDone ? (
                <CheckCircle2 className="h-4 w-4 text-[#5F7A61]" />
              ) : (
                <Circle className="h-4 w-4 text-slate-300" />
              )}
            </span>

            {isExpanded ? (
              <span className="truncate">
                <span className="font-medium">Day {day.day}:</span> {day.title}
              </span>
            ) : (
              <span className="font-semibold text-[13px]">{day.day}</span>
            )}
          </button>
        );
      })}
    </div>
  );

  const renderSidebarContent = (isExpanded, isMobileDrawer = false) => (
    <>
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200/80 px-4">
        {isExpanded && (
          <span className="text-[15px] font-semibold tracking-tight text-slate-900 truncate">
            GHL Calm Course
          </span>
        )}
        {isMobileDrawer ? (
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close course outline"
            className="rounded-lg p-2 text-slate-600 hover:bg-[#EBF0EC] hover:text-[#3F5942]"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setSidebarOpen((open) => !open)}
            aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            className="rounded-lg p-2 text-slate-600 hover:bg-[#EBF0EC] hover:text-[#3F5942]"
          >
            {sidebarOpen ? (
              <PanelLeftClose className="h-4 w-4" />
            ) : (
              <PanelLeftOpen className="h-4 w-4" />
            )}
          </button>
        )}
      </div>

      {isExpanded && (
        <div className="px-4 py-3.5 border-b border-slate-200/70 space-y-2">
          <div className="flex items-center justify-between text-[13px] text-slate-600 tabular-nums">
            <span>Course progress</span>
            <span className="font-medium text-[#3F5942]">
              {completedCount} of {roadmapDays.length} days
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-200/80 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#5F7A61] transition-[width] duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      <nav className="flex-1 overflow-y-auto p-2.5 space-y-2">
        {renderWeekGroup('Week 1 · Core GHL & workflows', week1Days, isExpanded)}
        {renderWeekGroup('Week 2 · Webhooks, APIs & AI', week2Days, isExpanded)}
      </nav>
    </>
  );

  return (
    <div className="min-h-screen h-screen bg-[#FAF9F6] text-slate-800 flex overflow-hidden">
      {/* Desktop collapsible sidebar */}
      {!focusMode && (
        <aside
          aria-label="Course outline"
          className={`hidden md:flex shrink-0 border-r border-slate-200/80 bg-[#F4F2EC]/70 flex-col transition-[width] duration-200 ease-out ${
            sidebarOpen ? 'w-72' : 'w-16'
          }`}
        >
          {renderSidebarContent(sidebarOpen, false)}
        </aside>
      )}

      {/* Mobile slide-over drawer */}
      {!focusMode && mobileMenuOpen && (
        <div className="fixed inset-0 z-30 md:hidden flex">
          <button
            type="button"
            aria-label="Close navigation backdrop"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-900/20 backdrop-blur-[1px]"
          />
          <aside
            aria-label="Mobile course outline"
            className="relative z-40 w-72 max-w-[85vw] h-full border-r border-slate-200/80 bg-[#F4F2EC] flex flex-col shadow-lg"
          >
            {renderSidebarContent(true, true)}
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        {!focusMode && (
          <header className="h-16 shrink-0 border-b border-slate-200/80 bg-[#FAF9F6]/90 backdrop-blur-sm px-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open course outline"
                className="md:hidden rounded-lg p-2 text-slate-600 hover:bg-[#EBF0EC] hover:text-[#3F5942]"
              >
                <Menu className="h-4 w-4" />
              </button>
              <span className="text-[13px] font-medium text-slate-600 tabular-nums truncate">
                {showCheatSheet
                  ? 'Concept translation cheat sheet'
                  : `Day ${activeDay.day} of ${roadmapDays.length}`}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setShowCheatSheet((open) => !open);
                  mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[13px] font-medium transition-colors ${
                  showCheatSheet
                    ? 'border-[#5F7A61] bg-[#5F7A61] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <BookMarked className="h-3.5 w-3.5" />
                <span>Cheat Sheet</span>
              </button>

              <button
                type="button"
                onClick={() => setFocusMode(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#D6E2D8] bg-[#EBF0EC] px-3.5 py-2 text-[13px] font-medium text-[#3F5942] hover:bg-[#D6E2D8]/70"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Focus Mode</span>
              </button>
            </div>
          </header>
        )}

        <main ref={mainRef} className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-5 py-8 sm:px-8 sm:py-10 leading-relaxed">
            {showCheatSheet ? (
              <CheatSheetView
                currentDayNumber={activeDay.day}
                onBack={() => {
                  setShowCheatSheet(false);
                  mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            ) : (
              <CourseDayView
                day={activeDay}
                dayIndex={currentIndex}
                totalDays={roadmapDays.length}
                progress={progress}
                onSelectDay={handleSelectDay}
              />
            )}
          </div>
        </main>
      </div>

      {focusMode && (
        <button
          type="button"
          onClick={() => setFocusMode(false)}
          className="fixed bottom-5 right-5 z-20 inline-flex items-center gap-2 rounded-full border border-[#D6E2D8] bg-[#FAF9F6]/95 px-4 py-2 text-[13px] font-medium text-[#3F5942] shadow-sm backdrop-blur-sm hover:bg-[#EBF0EC]"
        >
          <Minimize2 className="h-3.5 w-3.5" />
          <span>Exit Focus Mode</span>
        </button>
      )}
    </div>
  );
}
