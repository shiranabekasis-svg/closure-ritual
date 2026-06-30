import { useRitual } from "@/contexts/RitualContext";
import { useNavigate, useLocation } from "react-router-dom";
import { Moon, Sun } from "lucide-react";

const STAGES = [
  { num: 1, label: "השער" },
  { num: 2, label: "המראה" },
  { num: 3, label: "השחרור" },
  { num: 4, label: "הכתר" },
  { num: 5, label: "חופשייה" },
];

const ProgressBar = () => {
  const { completedStages, isStageUnlocked, darkMode, toggleDarkMode } = useRitual();
  const navigate = useNavigate();
  const location = useLocation();

  const currentStageNum = parseInt(location.pathname.split("/stage/")[1] || "0");
  const progress = (completedStages.length / 5) * 100;
  const completedCount = completedStages.length;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md border-b border-accent/20 shadow-lg">
      <div className="max-w-4xl mx-auto px-4 py-2">
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={toggleDarkMode}
            className="text-primary-foreground/70 hover:text-accent transition-colors p-1"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <div className="flex-1 flex items-center gap-1 md:gap-2">
            {STAGES.map((stage) => {
              const isCompleted = completedStages.includes(stage.num);
              const isCurrent = currentStageNum === stage.num;
              const isUnlocked = isStageUnlocked(stage.num);

              return (
                <button
                  key={stage.num}
                  onClick={() => isUnlocked && navigate(`/stage/${stage.num}`)}
                  disabled={!isUnlocked}
                  className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-heading transition-all duration-300 ${
                    isCurrent
                      ? "bg-accent text-primary scale-105"
                      : isCompleted
                      ? "bg-accent/30 text-accent"
                      : isUnlocked
                      ? "text-primary-foreground/60 hover:text-accent"
                      : "text-primary-foreground/25 cursor-not-allowed"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border ${
                      isCurrent ? "border-accent bg-accent/20" :
                      !isCompleted ? "border-primary-foreground/30" : ""
                    }`}
                    style={isCompleted ? { background: "linear-gradient(135deg, #c7a457, #f0dfa0, #b38728)", borderColor: "#c7a457", color: "#fff" } : undefined}
                  >
                    {isCompleted ? "✓" : stage.num}
                  </span>
                  <span className="hidden md:inline" style={{ color: "#f7f2ee" }}>{stage.label}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => navigate("/")}
            className="font-heading text-sm gold-gradient-text font-bold"
          >
            קלוז׳ר
          </button>
        </div>

        {/* Progress text + gold line */}
        <div className="flex items-center gap-2 mt-1.5">
          <div className="flex-1 h-0.5 bg-primary-foreground/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, #c7a457, #f0dfa0, #b38728)",
              }}
            />
          </div>
          <span className="text-[10px] font-heading text-primary-foreground/50 whitespace-nowrap">
            {completedCount} מתוך 5
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
