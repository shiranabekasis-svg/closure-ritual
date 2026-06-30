import { useState, useEffect } from "react";
import StageLayout from "@/components/ritual/StageLayout";
import ScrollReveal from "@/components/ritual/ScrollReveal";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, Download } from "lucide-react";
import GoldHeart from "@/components/ritual/GoldHeart";
import { useRitual } from "@/contexts/RitualContext";
import stage1Bg from "@/assets/stage1-bg.png";

import aff32 from "@/assets/affirmation-32.png";
import aff33 from "@/assets/affirmation-33.png";
import aff34 from "@/assets/affirmation-34.png";
import aff35 from "@/assets/affirmation-35.png";
import aff36 from "@/assets/affirmation-36.png";
import aff37 from "@/assets/affirmation-37.png";
import aff38 from "@/assets/affirmation-38.png";
import aff39 from "@/assets/affirmation-39.png";
import aff40 from "@/assets/affirmation-40.png";
import aff41 from "@/assets/affirmation-41.png";

const affirmationImages = [aff32, aff33, aff34, aff35, aff36, aff37, aff38, aff39, aff40, aff41];

const affirmations = [
  "הערך שלי הוא עובדה קיימת. הוא לא תלוי בביצועים, בהישגים או באישור של אף אחד.",
  "העבר שלי הוא ספרייה של חכמה, לא בית כלא של זהות.",
  "האנרגיה שלי שייכת לי; אני מושכת אותה בחזרה מכל מקום שבו פיזרתי אותה לחינם.",
  "אני בוחרת להיות שלמה ברגע זה, למרות כל החלקים שמרגישים עדיין לא גמורים.",
  "אני לא צריכה להיות מושלמת. אני ראויה ושלמה.",
  "אני מסכימה לפגוש את מה שעולה בי, ולהישאר בעלת הבית של העולם הפנימי שלי.",
  "הכתר שלי תמיד שם. הוא חלק בלתי נפרד ממי שאני, גם כשהוא מוסתר באבק.",
  "אני לא הציפיות של אחרים ממני. אני מי שאני בוחרת להיות, כאן ועכשיו.",
  "החירות שלי היא שריר שאני מאמנת בכל פעם שאני בוחרת בעצמי.",
  "אני בוחרת בחיים. בכל רגע מחדש.",
];

const Stage6Page = () => {
  const [currentAff, setCurrentAff] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const { setSelectedAffirmation } = useRitual();

  useEffect(() => {
    setSelectedAffirmation(affirmations[currentAff]);
  }, [currentAff, setSelectedAffirmation]);

  useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(() => {
      setCurrentAff((c) => (c + 1) % affirmations.length);
    }, 5000);
    return () => clearInterval(id);
  }, [autoPlay]);

  const downloadAffirmation = () => {
    const link = document.createElement("a");
    link.download = `affirmation-${currentAff + 1}.png`;
    link.href = affirmationImages[currentAff];
    link.click();
  };

  return (
    <StageLayout
      stageNum={4}
      title="הַכֶּתֶר"
      microCopy="את עושה עבודה נפלאה ✨"
      backgroundImage={stage1Bg}
    >
      <ScrollReveal delay={0.1}>
        <p className="leading-loose text-lg">
          זהו השלב האחרון של הטקס, שבו אנחנו מחברות את כל החלקים.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.15}>
        <blockquote className="border-r-4 border-primary pr-4 py-2 text-lg font-heading italic text-primary">
          אחרי שזיהית את הקולות, החזרת לעצמך את מה ששלך והשארת מאחור את מה שלא – הגיע הזמן לצאת לדרך עם תחושת <strong>סנטר ובעלות פנימית</strong> על החיים שלך.
        </blockquote>
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <p className="leading-loose">
          היזכרי במשאב שליווה אותך במסע הדמיון המודרך.
          <br /><br />
          תבדקי אם אולי יש עוד משאב שהיה רוצה להגיע, או שהיית רוצה להוסיף, כדי להישאר <strong className="text-primary">מחוזקת יותר</strong>.
          <br />
          זיכרי כי התרגול אף פעם לא מסתיים.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.25}>
        <p className="leading-loose">
          אנחנו רוצות ללמוד איך לתפוס את עצמנו על חם כשהדפוסים עולים, כשהפצע שוב מכאיב, ולפעול מתוך מקום שרואה אותך ונותן לך מקום, ולא רק נשאב לתוך הסיפור והמערבולת של הפצע.
        </p>
      </ScrollReveal>

      {/* Tool Box */}
      <ScrollReveal delay={0.3}>
        <div className="gold-gradient-border rounded-xl p-6 frosted-glass hover:shadow-[0_0_25px_rgba(199,164,87,0.15)] transition-shadow duration-300">
          <h3 className="font-heading text-xl font-bold text-primary mb-4">
            👑 לתפוס את עצמך על חם
          </h3>
          <p className="leading-loose mb-4">
            כשהקולות הישנים חוזרים, כשהריצוי מפעיל אותך, כשהלופ המחשבתי מתחיל – <strong className="text-primary">עצרי, נשמי</strong>, ושאלי את עצמך:
          </p>
          <div className="space-y-5 pr-4">
            <div className="bg-accent/5 rounded-lg p-4 border-r-2 border-accent">
              <p><GoldHeart /> <strong>של מי הקול שמדבר עכשיו?</strong></p>
              <p className="text-sm text-muted-foreground mt-1">(האם זו הילדה המרצה? המבקרת? הקול של אמא? ברגע שנתת לו שם – יצרת הפרדה).</p>
            </div>
            <div className="bg-accent/5 rounded-lg p-4 border-r-2 border-accent">
              <p><GoldHeart /> <strong>איפה הכתר שלי ברגע זה?</strong></p>
              <p className="text-sm text-muted-foreground mt-1">(הזדקפי פיזית. זכרי שהערך שלך הוא עובדה קיימת, הוא לא תלוי באישור של אף אחד סביב השולחן הזה. לכן ממש תדמייני שיש לך כתר על הראש - שאף פעם לא נופל).</p>
            </div>
            <div className="bg-accent/5 rounded-lg p-4 border-r-2 border-accent">
              <p><GoldHeart /> <strong>מהי הפעולה האחת שלי כרגע?</strong></p>
              <p className="text-sm text-muted-foreground mt-1">(מה אני בוחרת לעשות למען עצמי ב-60 השניות הקרובות? לשים גבול? לצאת לנשום? לווסת את עצמי? פשוט לשתוק ולזכור שזה שלהם ולא שלי?).</p>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Affirmation Carousel */}
      <ScrollReveal delay={0.35}>
        <div className="rounded-xl p-6">
          <h3 className="font-heading text-xl font-bold text-primary mb-6 text-center">
            ✨ 10 אפירמציות שיחזקו אותך
          </h3>

          <div className="relative min-h-[320px] flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentAff}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl overflow-hidden shadow-xl max-w-md mx-auto"
              >
                <img
                  src={affirmationImages[currentAff]}
                  alt={affirmations[currentAff]}
                  className="w-full h-auto"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              onClick={() => { setAutoPlay(false); setCurrentAff((c) => (c - 1 + affirmations.length) % affirmations.length); }}
              className="p-2 rounded-full bg-accent/10 hover:bg-accent/20 transition-colors text-accent"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="flex gap-1.5">
              {affirmations.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setAutoPlay(false); setCurrentAff(i); }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === currentAff ? "bg-accent scale-125" : "bg-accent/30"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => { setAutoPlay(false); setCurrentAff((c) => (c + 1) % affirmations.length); }}
              className="p-2 rounded-full bg-accent/10 hover:bg-accent/20 transition-colors text-accent"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>

          <div className="text-center mt-4">
            <button
              onClick={downloadAffirmation}
              className="inline-flex items-center gap-2 font-heading font-bold px-6 py-2.5 rounded-lg hover:opacity-90 transition-all text-white text-sm"
              style={{ background: "linear-gradient(135deg, #c7a457, #f0dfa0, #b38728)" }}
            >
              <Download className="w-4 h-4" />
              הורידי אפירמציה
            </button>
          </div>
        </div>
      </ScrollReveal>

      {/* Somatic Anchoring */}
      <ScrollReveal delay={0.4}>
        <div className="gold-gradient-border rounded-xl p-6 frosted-glass hover:shadow-[0_0_25px_rgba(199,164,87,0.15)] transition-shadow duration-300 text-center">
          <p className="leading-loose text-lg">
            הניחי יד אחת על הלב ויד אחת על הבטן. תרגישי את המגע החם.
            <br /><br />
            עכשיו, מהמקום הבוגר והחומל שלך, קראי את המשפטים הבאים כ<strong className="text-primary">הצהרת בעלות על חייך</strong>.
          </p>
        </div>
      </ScrollReveal>
    </StageLayout>
  );
};

export default Stage6Page;
