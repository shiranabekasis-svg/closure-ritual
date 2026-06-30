import { useRitual } from "@/contexts/RitualContext";
import { Timer, Play, Pause, RotateCcw } from "lucide-react";
import { useEffect } from "react";

const WritingTimer = () => {
  const { timerActive, timerSeconds, startTimer, stopTimer, resetTimer } = useRitual();

  const minutes = Math.floor(timerSeconds / 60);
  const seconds = timerSeconds % 60;

  useEffect(() => {
    if (timerSeconds === 0 && !timerActive) {
      try {
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 528;
        gain.gain.value = 0.1;
        osc.start();
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2);
        osc.stop(ctx.currentTime + 2);
      } catch {}
    }
  }, [timerSeconds, timerActive]);

  return (
    <div className="gold-gradient-border rounded-xl p-5 frosted-glass text-center space-y-3">
      <div className="flex items-center justify-center gap-2 text-accent">
        <Timer className="w-5 h-5" />
        <span className="font-heading font-bold text-sm">טיימר כתיבה — 20 דקות</span>
      </div>

      <div className="font-heading text-4xl font-black text-primary tabular-nums tracking-wider" dir="ltr">
        {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </div>

      <div className="flex items-center justify-center gap-3">
        {!timerActive ? (
          <button
            onClick={startTimer}
            className="rounded-full p-3 hover:opacity-90 transition-opacity shadow-md text-white"
            style={{ backgroundColor: "#e9ac9b" }}
          >
            <Play className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={stopTimer}
            className="bg-accent/20 text-accent rounded-full p-3 hover:bg-accent/30 transition-colors"
          >
            <Pause className="w-5 h-5" />
          </button>
        )}
        <button
          onClick={resetTimer}
          className="bg-muted text-muted-foreground rounded-full p-3 hover:bg-muted/80 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {timerSeconds === 0 && (
        <p className="text-accent font-heading text-sm animate-fade-in">
          ✨ הזמן הסתיים — קחי רגע לנשום
        </p>
      )}
    </div>
  );
};

export default WritingTimer;
