import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import shiranBg from "@/assets/shiran-bg.png";
import FooterCredit from "@/components/ritual/FooterCredit";
import { useRitual } from "@/contexts/RitualContext";
import { Moon, Sun } from "lucide-react";
import GoldHeart from "@/components/ritual/GoldHeart";

const InfoPage = () => {
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode } = useRitual();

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

      <div className="relative min-h-screen overflow-hidden">
        {/* Background */}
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

        <div className="relative max-w-3xl mx-auto px-6 py-12">
          {/* Back button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="mb-6"
          >
            <button
              onClick={() => navigate("/intro")}
              className="font-body text-sm text-primary hover:underline flex items-center gap-1"
            >
              → חזרה
            </button>
          </motion.div>

          {/* Text box 1 - Stages explanation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="rounded-xl p-6 max-w-2xl mx-auto mb-6 border border-accent/20 shadow-lg backdrop-blur-md"
            style={{ backgroundColor: "rgba(255, 255, 255, 0.60)" }}
          >
            <div className="font-body text-base md:text-lg leading-loose space-y-4 text-right" style={{ color: "#024359" }}>
              <p className="font-bold">כדי שתדעי מה אנחנו הולכות לעשות כאן הנה תקציר:</p>

              <div className="gold-gradient-border rounded-lg p-4 space-y-3 my-4">
                <p><GoldHeart /> <strong>בשלב 1: השער</strong> — נעשה מסע קצר של דימיון מודרך שיעזור לך להיכנס לתוך התהליך.</p>
                <p><GoldHeart /> <strong>בשלב 2: המראה</strong> — את הולכת להשתמש ב-AI כשותף למסע כדי לזהות את הפצע שמפעיל אותך, את הקול שתקוע לך בראש ולהבין מה ואת מי את רוצה לשחרר.</p>
                <p>את תגלי שחלק גדול מהמשקל שאת סוחבת הוא בכלל לא שלך.</p>
                <p><GoldHeart /> <strong>שלב 3: השחרור</strong> — <span className="text-primary font-semibold">המטרה היא לא רק 'לדעת' אלא לפרוק מהגוף.</span></p>
                <p>נעבור לטקס כתיבה שיעזור לך לכתוב את שעל ליבך, לפרק את הקולות ולעשות קלוז׳ר, כדי להשאיר את המשא מאחור.</p>
                <p><GoldHeart /> <strong>שלב 4: הכתר</strong> — בשלב האחרון תקבלי כלים שיעזרו לך 'לתפוס את עצמך על חם' כל פעם שהקולות הישנים יחזרו, כשהפצע ישתפשף או הדפוס יתעורר.</p>
              </div>
            </div>
          </motion.div>

          {/* Text box 2 - Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="rounded-xl p-6 max-w-2xl mx-auto mb-8 border border-accent/20 shadow-lg backdrop-blur-md"
            style={{ backgroundColor: "rgba(255, 255, 255, 0.60)" }}
          >
            <div className="font-body text-base md:text-lg leading-loose space-y-4 text-right" style={{ color: "#024359" }}>
              <p>זה לא ידרוש ממך שעות, זה ידרוש ממך אומץ להסתכל במראה המלוכלכת ולהחליט, שכל פעם מחדש, את לא לוקחת את החמץ הזה איתך.</p>
              <p className="font-bold">שימי אוזניות. תתנתקי מהעולם לחצי שעה.</p>
              <p>תלחצי על האודיו של שלב 1, וניפגש שם.</p>
              <p>תזכרי שבכל רגע נתון יש לך את האפשרות הזכות ואפילו את החובה, לקום ולבחור מחדש</p>
              <p className="font-heading font-bold text-xl">להיות-למרות.</p>
            </div>
          </motion.div>

          {/* Continue button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-center"
          >
            <button
              onClick={() => navigate("/stages")}
              className="font-heading font-bold text-lg px-10 py-4 rounded-lg hover:opacity-90 transition-all shadow-lg hover:scale-[1.02] text-white"
              style={{ backgroundColor: "#f8573a" }}
            >
              המשיכי לטקס →
            </button>
          </motion.div>

          <FooterCredit />
        </div>
      </div>
    </div>
  );
};

export default InfoPage;
