import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import StageLayout from "@/components/ritual/StageLayout";
import ScrollReveal from "@/components/ritual/ScrollReveal";
import stage1Bg from "@/assets/stage1-bg.png";

const Stage7Page = () => {
  const hasConfettied = useRef(false);

  useEffect(() => {
    if (hasConfettied.current) return;
    hasConfettied.current = true;
    const duration = 3000;
    const end = Date.now() + duration;
    const colors = ["#c7a457", "#f0dfa0", "#b38728", "#e8d48b", "#aa771c"];
    const frame = () => {
      confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors });
      confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);

  return (
    <StageLayout stageNum={5} title="להיות חופשייה — למרות הכל" backgroundImage={stage1Bg}>
      <ScrollReveal>
        <blockquote className="border-r-4 border-primary pr-4 py-3 text-lg font-heading italic text-primary">
          החירות שחווית כאן בטקס היא לא חירות שתלויה בכך שהעולם בחוץ יירגע.
        </blockquote>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <p className="leading-loose text-lg">
          היא לא מחכה שהמלחמה תיגמר, שהמשפחה תשתנה או שהלבד ייעלם. חירות אמיתית היא היכולת שלך להרגיש שיש לך <strong className="text-primary">מקום ולגיטימציה להיות, להרגיש את היציבות והסנטר הפנימי שלך</strong> — למרות שהמציאות לוחצת.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <p className="leading-loose text-lg">
          כדי לשמר את זה בגוף, אני רוצה שתזכרי: בכל פעם שאת מרגישה כדי לשמר את זה בגוף, אני רוצה שתזכרי: בכל פעם שאת מרגישה שהצמצום חוזר, שהקולות הרעים מגיעים, שתחושת הבדידות עולה, שהנשימה נהיית קצרה או שהריצוי מפעיל אותך – <strong className="text-primary">חזרי אל המשאב שלך</strong>. דמייני את הכתר. שהקולות הרעים מגיעים, שתחושת הבדידות עולה, שהנשימה נהיית קצרה או שהריצוי מפעיל אותך – <strong className="text-primary">חזרי אל המשאב שלך</strong>. דמייני את הכתר.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.3}>
        <div className="rounded-xl p-6 gold-gradient-border text-center" style={{ backgroundColor: "#ffffff" }}>
          <p className="font-heading text-xl font-bold text-primary leading-relaxed">
           הכתר הוא לא רק קישוט, הוא התזכורת לכך שאת <span className="text-primary">בעלת הבית בעולם הפנימי שלך</span>.
           <br /><br />
           אף אחד לא יכול לקחת ממך את הזכות לבחור איך להגיב, איך לנשום ואיך לראות את עצמך.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.4}>
        <blockquote className="border-r-4 border-primary pr-4 py-3 text-lg font-heading italic text-primary text-center">
          החירות שלך נמצאת ברווח שבין מה שקורה בחוץ לבין התגובה שלך בפנים.
          <br />
          ברווח הזה, את בוחרת בך. בכל רגע מחדש.
        </blockquote>
      </ScrollReveal>
    </StageLayout>
  );
};

export default Stage7Page;
