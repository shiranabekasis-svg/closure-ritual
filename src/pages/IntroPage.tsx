import { useNavigate } from "react-router-dom";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import shiranBg from "@/assets/shiran-bg.png";
import FooterCredit from "@/components/ritual/FooterCredit";
import { useRitual } from "@/contexts/RitualContext";
import { Moon, Sun, Play } from "lucide-react";

const VIDEO_URL = "https://oogkztawtftcloluzyik.supabase.co/storage/v1/object/public/videos/intro-video.mp4";

const IntroPage = () => {
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode } = useRitual();
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayClick = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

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

      <header className="relative min-h-screen flex flex-col overflow-hidden">
        {/* Background image - optimized for mobile */}
        <div
          className="absolute inset-0 bg-cover bg-no-repeat md:bg-fixed"
          style={{
            backgroundImage: `url(${shiranBg})`,
            backgroundPosition: "center 30%",
          }}
        />
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(247, 242, 238, 0.85)" }} />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative flex-1 flex flex-col items-center justify-center max-w-3xl mx-auto px-6 py-12 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading text-7xl md:text-8xl font-black tracking-tight mb-4 gold-gradient-text"
          >
            קלוז׳ר
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="font-body font-bold text-lg text-primary mb-2"
            style={{ fontFamily: "'Assistant', sans-serif" }}
          >
            להסכים לשחרר ולהתחיל לחיות.
          </motion.p>

          {/* Video Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="relative w-full max-w-[85vw] sm:max-w-[70vw] md:max-w-[320px] mx-auto rounded-lg overflow-hidden mb-8 border border-accent/20 shadow-2xl"
            style={{ aspectRatio: "9/16" }}
          >
            <video
              ref={videoRef}
              src={VIDEO_URL}
              playsInline
              controls={isPlaying}
              preload="metadata"
              onEnded={() => setIsPlaying(false)}
              className="absolute inset-0 w-full h-full object-cover"
            />
            {!isPlaying && (
              <button
                onClick={handlePlayClick}
                className="absolute inset-0 flex items-center justify-center bg-black/20 z-10"
              >
                <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center shadow-lg">
                  <Play className="text-primary-foreground ml-1" size={28} fill="currentColor" />
                </div>
              </button>
            )}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-base mt-4 font-body font-bold text-primary"
          >
            ⏳ הטקס לוקח כ-45 דקות
          </motion.p>

          {/* Button after text */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <button
              onClick={() => navigate("/info")}
              className="inline-block font-heading font-bold text-base px-8 py-3 rounded-lg hover:opacity-90 transition-all shadow-md border border-accent/30 hover:scale-[1.02] text-white animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite] bg-primary mt-4"
            >
              לחצי עלי כדי להתחיל את הטקס
            </button>
          </motion.div>
        </div>
      </header>
      <FooterCredit />
    </div>
  );
};

export default IntroPage;
