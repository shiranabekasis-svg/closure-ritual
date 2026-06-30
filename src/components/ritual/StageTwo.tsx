import { useState } from "react";

const StageTwo = () => {
  const [situation, setSituation] = useState("");

  return (
    <div className="space-y-6 pb-4 animate-accordion-content">
      <p className="leading-loose">
        כאן את הולכת להשתמש בבינה מלאכותית כשותפה למסע. שתפי כאן למטה סיטואציה שמפעילה אותך (מה שנקרא- מה טרגר אותך?), כזו שבה ויתרת על הגבולות או הצרכים שלך. "המראה" תנתח אותה ותעזור לך לזהות 'של מי הקול הזה', מה הצל והסופר-פאוור של הפצע, ומהו החמץ שאת משאירה מאחור.
      </p>

      <textarea
        value={situation}
        onChange={(e) => setSituation(e.target.value)}
        placeholder="שתפי כאן את הסיטואציה שלך..."
        className="w-full min-h-[160px] p-5 rounded-lg border border-border bg-background font-body text-foreground text-base leading-relaxed resize-y focus:outline-none focus:ring-2 focus:ring-accent/50 placeholder:text-muted-foreground"
      />

      <button className="bg-accent text-gold-foreground font-heading font-bold px-8 py-3 rounded-lg hover:opacity-90 transition-opacity shadow-sm">
        נתחי את הסיטואציה שלי ✨
      </button>

      <p className="text-muted-foreground text-sm mt-4">
        קחי את התובנות ו-3 המילים שקיבלת והמשיכי לשלב 3.
      </p>
    </div>
  );
};

export default StageTwo;
