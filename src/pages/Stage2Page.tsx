import StageLayout from "@/components/ritual/StageLayout";
import ScrollReveal from "@/components/ritual/ScrollReveal";
import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { useRitual } from "@/contexts/RitualContext";
import { supabase } from "@/integrations/supabase/client";
import stage1Bg from "@/assets/stage1-bg.png";

const Stage2Page = () => {
  const [situation, setSituation] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { setSituation: saveSituation, setAiResponse: saveAiResponse } = useRitual();

  const handleAnalyze = async () => {
    if (!situation.trim()) return;
    setIsLoading(true);
    setAnalysis("");
    saveSituation(situation);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/mirror-analyze`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({ situation: situation.trim() }),
        }
      );

      if (!response.ok || !response.body) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error || "שגיאה בניתוח");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";
      let fullText = "";
      let streamDone = false;

      while (!streamDone) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);

          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") {
            streamDone = true;
            break;
          }

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) {
              fullText += content;
              setAnalysis(fullText);
            }
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }

      saveAiResponse(fullText);
    } catch (e) {
      console.error("AI analysis error:", e);
      setAnalysis(e instanceof Error ? e.message : "שגיאה בניתוח הסיטואציה. נסי שוב.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <StageLayout
      stageNum={2}
      title="המראה"
      microCopy="כל תובנה שלך היא צעד לחופש 💛"
      backgroundImage={stage1Bg}
    >
      <ScrollReveal>
        <p className="leading-loose text-lg">
          כאן את הולכת להשתמש בבינה מלאכותית כשותפה למסע.
          <br /><br />
          שתפי כאן למטה סיטואציה שמפעילה אותך (מה שנקרא- מה טרגר אותך?), כזו שבה ויתרת על הגבולות או הצרכים שלך.
          <br /><br />
          "המראה" תנתח אותה ותעזור לך לזהות 'של מי הקול הזה', מה הצל והסופר-פאוור של הפצע, ומה את משאירה מאחור.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <textarea
          value={situation}
          onChange={(e) => setSituation(e.target.value)}
          placeholder="שתפי כאן את הסיטואציה שלך..."
          className="w-full min-h-[160px] p-5 rounded-lg border-2 border-accent/30 bg-background font-body text-foreground text-base leading-relaxed resize-y focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent placeholder:text-muted-foreground transition-all"
        />
      </ScrollReveal>

      <ScrollReveal delay={0.3}>
        <button
          onClick={handleAnalyze}
          disabled={isLoading || !situation.trim()}
          className="font-heading font-bold px-8 py-3 rounded-lg hover:opacity-90 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 mx-auto text-white"
          style={{ background: "linear-gradient(135deg, #c7a457, #f0dfa0, #b38728)" }}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              מנתחת...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              נתחי את הסיטואציה שלי ✨
            </>
          )}
        </button>
      </ScrollReveal>

      {analysis && (
        <ScrollReveal>
          <div className="gold-gradient-border rounded-xl p-6 frosted-glass space-y-3">
            <h3 className="font-heading text-lg font-bold text-accent">
              🪞 מה המראה מראה לך
            </h3>
            <p className="leading-loose whitespace-pre-wrap">{analysis}</p>
          </div>
        </ScrollReveal>
      )}

      <ScrollReveal delay={0.4}>
        <p className="text-muted-foreground text-xl mt-4 font-heading">
          קחי את התובנות ו-3 המילים שקיבלת והמשיכי לשלב 3.
        </p>
      </ScrollReveal>
    </StageLayout>
  );
};

export default Stage2Page;
