import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'ghl-calm-course-progress-v1';

const DEFAULT_PROGRESS = {
  currentDayId: 'day-1',
  completedDays: [],
  completedTasks: [],
  completedCriteria: [],
  quizAnswers: {},
  selfRatings: {},
};

function loadStoredProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      currentDayId:
        typeof parsed.currentDayId === 'string' && parsed.currentDayId.startsWith('day-')
          ? parsed.currentDayId
          : 'day-1',
      completedDays: Array.isArray(parsed.completedDays) ? parsed.completedDays : [],
      completedTasks: Array.isArray(parsed.completedTasks) ? parsed.completedTasks : [],
      completedCriteria: Array.isArray(parsed.completedCriteria) ? parsed.completedCriteria : [],
      quizAnswers:
        parsed.quizAnswers && typeof parsed.quizAnswers === 'object' && !Array.isArray(parsed.quizAnswers)
          ? parsed.quizAnswers
          : {},
      selfRatings:
        parsed.selfRatings && typeof parsed.selfRatings === 'object' && !Array.isArray(parsed.selfRatings)
          ? parsed.selfRatings
          : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [state, setState] = useState(loadStoredProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [state]);

  const setCurrentDayId = useCallback((dayId) => {
    setState((prev) => ({
      ...prev,
      currentDayId: dayId,
    }));
  }, []);

  const toggleDay = useCallback((dayId) => {
    setState((prev) => {
      const exists = prev.completedDays.includes(dayId);
      const completedDays = exists
        ? prev.completedDays.filter((id) => id !== dayId)
        : [...prev.completedDays, dayId];
      return { ...prev, completedDays };
    });
  }, []);

  const markDayComplete = useCallback((dayId) => {
    setState((prev) => {
      if (prev.completedDays.includes(dayId)) return prev;
      return { ...prev, completedDays: [...prev.completedDays, dayId] };
    });
  }, []);

  const toggleTask = useCallback((taskKey) => {
    setState((prev) => {
      const exists = prev.completedTasks.includes(taskKey);
      const completedTasks = exists
        ? prev.completedTasks.filter((id) => id !== taskKey)
        : [...prev.completedTasks, taskKey];
      return { ...prev, completedTasks };
    });
  }, []);

  const toggleCriterion = useCallback((criterionId) => {
    setState((prev) => {
      const exists = prev.completedCriteria.includes(criterionId);
      const completedCriteria = exists
        ? prev.completedCriteria.filter((id) => id !== criterionId)
        : [...prev.completedCriteria, criterionId];
      return { ...prev, completedCriteria };
    });
  }, []);

  const setQuizAnswer = useCallback((questionId, answer) => {
    setState((prev) => ({
      ...prev,
      quizAnswers: {
        ...prev.quizAnswers,
        [questionId]: answer,
      },
    }));
  }, []);

  const resetQuiz = useCallback(() => {
    setState((prev) => ({
      ...prev,
      quizAnswers: {},
    }));
  }, []);

  const setSelfRating = useCallback((skillId, rating) => {
    setState((prev) => ({
      ...prev,
      selfRatings: {
        ...prev.selfRatings,
        [skillId]: rating,
      },
    }));
  }, []);

  const resetAll = useCallback(() => {
    setState(DEFAULT_PROGRESS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return {
    currentDayId: state.currentDayId,
    setCurrentDayId,
    completedDays: state.completedDays,
    toggleDay,
    markDayComplete,
    completedTasks: state.completedTasks,
    toggleTask,
    completedCriteria: state.completedCriteria,
    toggleCriterion,
    quizAnswers: state.quizAnswers,
    setQuizAnswer,
    resetQuiz,
    selfRatings: state.selfRatings,
    setSelfRating,
    resetAll,
  };
}

export default useProgress;
