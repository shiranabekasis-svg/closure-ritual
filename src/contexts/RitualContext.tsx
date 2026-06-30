import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";

interface RitualState {
  completedStages: number[];
  currentStage: number;
  darkMode: boolean;
  timerActive: boolean;
  timerSeconds: number;
  resource: string;
  situation: string;
  aiResponse: string;
  selectedAffirmation: string;
}

interface RitualContextType extends RitualState {
  completeStage: (stage: number) => void;
  isStageUnlocked: (stage: number) => boolean;
  setCurrentStage: (stage: number) => void;
  toggleDarkMode: () => void;
  startTimer: () => void;
  stopTimer: () => void;
  resetTimer: () => void;
  tickTimer: () => void;
  setResource: (val: string) => void;
  setSituation: (val: string) => void;
  setAiResponse: (val: string) => void;
  setSelectedAffirmation: (val: string) => void;
}

const RitualContext = createContext<RitualContextType | null>(null);

const STORAGE_KEY = "closure-ritual-state";

const loadState = (): Partial<RitualState> => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
};

const saveState = (state: Partial<RitualState>) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
};

export const RitualProvider = ({ children }: { children: ReactNode }) => {
  const saved = loadState();
  const [completedStages, setCompletedStages] = useState<number[]>(saved.completedStages || []);
  const [currentStage, setCurrentStage] = useState(saved.currentStage || 0);
  const [darkMode, setDarkMode] = useState(saved.darkMode || false);
  const [timerActive, setTimerActive] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(saved.timerSeconds || 1200);
  const [resource, setResourceState] = useState(saved.resource || "");
  const [situation, setSituationState] = useState(saved.situation || "");
  const [aiResponse, setAiResponseState] = useState(saved.aiResponse || "");
  const [selectedAffirmation, setSelectedAffirmationState] = useState(saved.selectedAffirmation || "");

  useEffect(() => {
    saveState({ completedStages, currentStage, darkMode, timerSeconds, resource, situation, aiResponse, selectedAffirmation });
  }, [completedStages, currentStage, darkMode, timerSeconds, resource, situation, aiResponse, selectedAffirmation]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (!timerActive) return;
    const id = setInterval(() => {
      setTimerSeconds((s) => {
        if (s <= 1) {
          setTimerActive(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerActive]);

  const completeStage = (stage: number) => {
    setCompletedStages((prev) => (prev.includes(stage) ? prev : [...prev, stage]));
  };

  const isStageUnlocked = (stage: number) => {
    if (stage <= 1) return true;
    return completedStages.includes(stage - 1);
  };

  const toggleDarkMode = () => setDarkMode((d) => !d);
  const startTimer = () => setTimerActive(true);
  const stopTimer = () => setTimerActive(false);
  const resetTimer = () => { setTimerActive(false); setTimerSeconds(1200); };
  const tickTimer = () => setTimerSeconds((s) => Math.max(0, s - 1));
  const setResource = useCallback((val: string) => setResourceState(val), []);
  const setSituation = useCallback((val: string) => setSituationState(val), []);
  const setAiResponse = useCallback((val: string) => setAiResponseState(val), []);
  const setSelectedAffirmation = useCallback((val: string) => setSelectedAffirmationState(val), []);

  return (
    <RitualContext.Provider
      value={{
        completedStages,
        currentStage,
        darkMode,
        timerActive,
        timerSeconds,
        resource,
        situation,
        aiResponse,
        selectedAffirmation,
        completeStage,
        isStageUnlocked,
        setCurrentStage,
        toggleDarkMode,
        startTimer,
        stopTimer,
        resetTimer,
        tickTimer,
        setResource,
        setSituation,
        setAiResponse,
        setSelectedAffirmation,
      }}
    >
      {children}
    </RitualContext.Provider>
  );
};

export const useRitual = () => {
  const ctx = useContext(RitualContext);
  if (!ctx) throw new Error("useRitual must be used within RitualProvider");
  return ctx;
};
