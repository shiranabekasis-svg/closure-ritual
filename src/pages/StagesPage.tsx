import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import shiranBg from "@/assets/shiran-bg.png";
import ScrollReveal from "@/components/ritual/ScrollReveal";
import FooterCredit from "@/components/ritual/FooterCredit";
import { useRitual } from "@/contexts/RitualContext";
import { Moon, Sun } from "lucide-react";

const StagesPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);
  const { completedStages, darkMode, toggleDarkMode, isStageUnlocked } = useRitual();

  const maxCompleted = completedStages.length > 0 ? Math.max(...completedStages) : 0;
  const allDone = maxCompleted >= 5;
  const continueStage = allDone ? 5 : Math.min(maxCompleted + 1, 5);

  return (
    <div className="min-h-screen bg-background">
      {/* Dark mode toggle */}
      <button
        onClick={toggleDarkMode}
        className="fixed top-4 left-4 z-50 p-2 rounded-full bg-primary/80 backdrop-blur text-primary-foreground hover:bg-primary transition-colors"
        aria-label="Toggle dark mode"
      >
        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      <main
        className="relative min-h-screen py-16 bg-cover bg-center bg-no-repeat md:bg-fixed"
        style={{ backgroundImage: `url(${shiranBg})` }}
      >
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(2, 67, 89, 0.85)" }} />

        <div className="relative max-w-3xl mx-auto px-6">
          {/* Back button */}
          <div className="mb-6 pt-4">
            <button
              onClick={() => navigate("/info")}
              className="font-body text-sm text-white/80 hover:text-white hover:underline flex items-center gap-1"
            >
              → חזרה
            </button>
          </div>

          <ScrollReveal>
            <h2 className="font-heading text-3xl font-bold text-white text-center mb-10">
              השלבים שלך
            </h2>
          </ScrollReveal>

          <div className="space-y-4">
            {[
              { num: 1, title: "שלב 1 · השער", desc: "דמיון מודרך ובניית מיכל בטוח" },
              { num: 2, title: "שלב 2 · המראה", desc: "ניתוח הסיטואציה עם AI" },
              { num: 3, title: "שלב 3 · השחרור", desc: "טקס כתיבה וביעור חמץ רגשי" },
              { num: 4, title: "שלב 4 · הכתר", desc: "כלים ואפירמציות" },
              { num: 5, title: "שלב 5 · חופשייה", desc: "חירות פנימית" },
            ].map((stage, i) => {
              const unlocked = isStageUnlocked(stage.num);
              const completed = completedStages.includes(stage.num);
              const isNextStage = !completed && unlocked;

              return (
                <ScrollReveal key={stage.num} delay={i * 0.1}>
                  <button
                    onClick={() => unlocked && navigate(`/stage/${stage.num}`)}
                    disabled={!unlocked}
                    className={`w-full text-right rounded-xl px-6 py-5 transition-all duration-300 shadow-lg ${
                      isNextStage
                        ? "shadow-[0_0_25px_rgba(199,164,87,0.3)] scale-[1.02] ring-2 ring-accent"
                        : unlocked
                        ? "hover:shadow-[0_0_25px_rgba(199,164,87,0.2)] hover:scale-[1.01] cursor-pointer"
                        : "opacity-60 cursor-not-allowed"
                    }`}
                    style={{ backgroundColor: "#f7f2ee" }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-heading text-xl font-bold text-primary">
                          {stage.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mt-1">{stage.desc}</p>
                      </div>
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center font-heading font-bold text-sm"
                        style={
                          completed
                            ? { background: "linear-gradient(135deg, #c7a457, #f0dfa0, #b38728)", color: "#fff" }
                            : unlocked
                            ? { background: "linear-gradient(135deg, #c7a457, #f0dfa0, #b38728)", color: "#fff" }
                            : { border: "2px solid #9ca3af", color: "#9ca3af" }
                        }
                      >
                        {completed ? "✓" : unlocked ? "→" : "🔒"}
                      </div>
                    </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>

          {completedStages.length > 0 && (
            <ScrollReveal delay={0.5}>
              <div className="text-center mt-8">
                <button
                  onClick={() => navigate(`/stage/${continueStage}`)}
                  className="font-heading font-bold text-lg px-10 py-4 rounded-lg hover:opacity-90 transition-all shadow-lg hover:scale-[1.02] text-white"
                  style={{ backgroundColor: "#f8573a" }}
                >
                  {allDone ? "חזרי לטקס ✨" : `המשיכי מאיפה שהפסקת — שלב ${continueStage} →`}
                </button>
              </div>
            </ScrollReveal>
          )}

          <FooterCredit light />
        </div>
      </main>
    </div>
  );
};

export default StagesPage;
