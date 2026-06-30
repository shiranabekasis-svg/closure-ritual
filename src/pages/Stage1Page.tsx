import StageLayout from "@/components/ritual/StageLayout";
import ScrollReveal from "@/components/ritual/ScrollReveal";
import stage1Bg from "@/assets/stage1-bg.png";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Volume2, VolumeX } from "lucide-react";
import { useRitual } from "@/contexts/RitualContext";

const LOCAL_AUDIO_PATH = "/audio/guided-meditation-stage1.mp3";

const Stage1Page = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { resource, setResource } = useRitual();
  const [localResource, setLocalResource] = useState(resource || "");

  const toggleAudio = async () => {
    const audio = audioRef.current;

    if (!audio || isLoading) return;

    if (isPlaying) {
      audio.pause();
      audio.currentTime = 0;
      setIsPlaying(false);
      return;
    }

    if (audio.ended) {
      audio.currentTime = 0;
    }

    try {
      setIsLoading(true);
      await audio.play();
      setIsPlaying(true);
    } catch {
      toast.error("לא הצלחנו להפעיל את ההקלטה");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResourceSave = () => {
    setResource(localResource);
    toast.success("המשאב נשמר בהצלחה! 💎");
  };

  return (
    <StageLayout
      stageNum={1}
      title="השער"
      microCopy="את עושה צעד אמיץ ✨"
      backgroundImage={stage1Bg}
    >
      <ScrollReveal>
        <p className="leading-loose text-lg">
          מיד מתחת לטקסט הזה מחכה לך הקלטה של מסע קצר של דמיון מודרך.
          <br />
          לפני שצוללים פנימה, אנחנו חייבות להרגיש בטוחות ולבנות 'מיכל' של כוח.
          <br /><br />
          בדיוק כמו שלא מתחילים לנקות לפני שמוודאים שיש מספיק נייר סופג - ככה אנחנו נותנות ביטחון למערכת שלך,
          כדי שהמבקרת הפנימית, השומרת שלך, לא תחסום אותך מלפגוש את הפצע ולהתחיל להרפות ולשחרר.
        </p>
      </ScrollReveal>

      {/* Audio Player */}
      <ScrollReveal delay={0.2}>
        <div className="gold-gradient-border rounded-xl p-6 frosted-glass text-center space-y-4">
          <h3 className="font-heading text-xl font-bold text-primary">
            🎧 דמיון מודרך
          </h3>
          <p className="text-muted-foreground text-sm">
            לחצי על הכפתור, עצמי עיניים והתחילי את המסע
          </p>

          <button
            onClick={toggleAudio}
            disabled={isLoading}
            className="rounded-full p-5 hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 mx-auto flex items-center justify-center text-white disabled:opacity-70 disabled:hover:scale-100"
            style={{ backgroundColor: "#e9ac9b" }}
          >
            {isPlaying ? <VolumeX className="w-8 h-8" /> : <Volume2 className="w-8 h-8" />}
          </button>

          <p className="text-xs text-muted-foreground">
            {isLoading
              ? "טוען את המדיטציה..."
              : isPlaying
                ? "המסע מתנגן... עצמי עיניים ותני לעצמך לזרום"
                : "לחצי להפעלת הדמיון המודרך"}
          </p>

          <audio
            ref={audioRef}
            src={LOCAL_AUDIO_PATH}
            preload="auto"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={(event) => {
              event.currentTarget.currentTime = 0;
              setIsPlaying(false);
            }}
          />
        </div>
      </ScrollReveal>

      {/* Resource question */}
      <ScrollReveal delay={0.3}>
        <div className="gold-gradient-border rounded-xl p-6 frosted-glass space-y-4">
          <h3 className="font-heading text-xl font-bold text-primary">
            💎 מה המשאב שבחרת לך ומה לקחת איתך מהמסע?
          </h3>
          <textarea
            value={localResource}
            onChange={(e) => setLocalResource(e.target.value)}
            placeholder="כתבי כאן את המשאב שבחרת ומה לקחת איתך..."
            className="w-full min-h-[100px] p-4 rounded-lg border-2 border-accent/30 bg-background font-body text-foreground text-base leading-relaxed resize-y focus:outline-none focus:ring-2 focus:ring-accent/50 placeholder:text-muted-foreground transition-all"
          />
          <button
            onClick={handleResourceSave}
            disabled={!localResource.trim()}
            className="font-heading font-bold px-6 py-2.5 rounded-lg hover:opacity-90 transition-all disabled:opacity-50 text-white"
            style={{ background: "linear-gradient(135deg, #c7a457, #f0dfa0, #b38728)" }}
          >
            שמרי ✨
          </button>
        </div>
      </ScrollReveal>
    </StageLayout>
  );
};

export default Stage1Page;
