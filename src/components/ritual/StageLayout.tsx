import { ReactNode, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { useRitual } from "@/contexts/RitualContext";
import ProgressBar from "./ProgressBar";
import FooterCredit from "./FooterCredit";
import { Lock, ArrowRight } from "lucide-react";

interface StageLayoutProps {
  stageNum: number;
  title: string;
  children: ReactNode;
  microCopy?: string;
  showTimer?: boolean;
  backgroundImage?: string;
  hideDefaultComplete?: boolean;
}

const TOTAL_STAGES = 5;

const StageLayout = ({ stageNum, title, children, microCopy, backgroundImage, hideDefaultComplete }: StageLayoutProps) => {
  const { completeStage, isStageUnlocked, completedStages } = useRitual();
  const navigate = useNavigate();
  const isUnlocked = isStageUnlocked(stageNum);
  const isCompleted = completedStages.includes(stageNum);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [stageNum]);

  if (!isUnlocked) {
    return (
      <>
        <ProgressBar />
        <div className="min-h-screen bg-background flex items-center justify-center pt-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-4 p-8"
          >
            <Lock className="w-16 h-16 text-accent mx-auto" />
            <h2 className="font-heading text-2xl font-bold text-primary">השלב הזה נעול</h2>
            <p className="text-muted-foreground">סיימי את שלב {stageNum - 1} כדי להמשיך</p>
            <button
              onClick={() => navigate(`/stage/${stageNum - 1}`)}
              className="bg-primary text-primary-foreground font-heading font-bold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
            >
              חזרי לשלב {stageNum - 1}
            </button>
          </motion.div>
        </div>
      </>
    );
  }

  const triggerHaptic = () => {
    if (navigator.vibrate) navigator.vibrate(30);
  };

  const handleComplete = () => {
    triggerHaptic();
    completeStage(stageNum);

  if (stageNum === TOTAL_STAGES) {
      const colors = ["#c7a457", "#f0dfa0", "#b38728", "#e8d48b"];
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 }, colors });
      navigate("/closing");
    } else {
      navigate(`/stage/${stageNum + 1}`);
    }
  };

  const handleBack = () => {
    if (stageNum > 1) {
      navigate(`/stage/${stageNum - 1}`);
    } else {
      navigate("/");
    }
  };

  return (
    <>
      <ProgressBar />
      <div
        className="min-h-screen bg-background bg-cover bg-center bg-no-repeat bg-fixed pt-16"
        style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : undefined}
      >
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* Stage header - orange background */}
          <div className="py-10 text-center" style={{ backgroundColor: "#f8573a" }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <span className="text-white/80 font-heading text-sm tracking-widest">
                שלב {stageNum} מתוך {TOTAL_STAGES}
              </span>
              <h1 className="font-heading text-3xl md:text-5xl font-black text-white mt-2">
                {title}
              </h1>
            </motion.div>
          </div>

          {/* Content */}
          <main className="max-w-3xl mx-auto px-6 py-10">
            {/* Back button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <button
                onClick={handleBack}
                className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors font-heading text-sm mb-6"
              >
                <ArrowRight className="w-4 h-4" />
                {stageNum > 1 ? `חזרה לשלב ${stageNum - 1}` : "חזרה לדף הראשי"}
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="space-y-6 font-body text-base leading-relaxed"
            >
              {children}
            </motion.div>

            {/* Micro-copy */}
            {microCopy && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="text-center font-heading text-lg mt-10"
                style={{ color: "#e9ac9b" }}
              >
                {microCopy}
              </motion.p>
            )}

            {/* Complete / Continue button */}
            {!hideDefaultComplete && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="text-center mt-12 mb-8"
              >
                <button
                  onClick={handleComplete}
                  className={`font-heading font-bold text-lg px-10 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] text-white`}
                  style={
                   stageNum === TOTAL_STAGES
                      ? { backgroundColor: "#e9ac9b" }
                      : { background: "linear-gradient(135deg, #c7a457, #f0dfa0, #b38728)" }
                  }
                >
                  {stageNum < TOTAL_STAGES ? "המשיכי לשלב הבא →" : "סיימי את הטקס ✨"}
                </button>
                {isCompleted && (
                  <p className="text-accent text-sm mt-2">✓ השלמת שלב זה</p>
                )}
              </motion.div>
            )}

            <FooterCredit />
          </main>
        </motion.div>
      </div>
    </>
  );
};

export default StageLayout;
