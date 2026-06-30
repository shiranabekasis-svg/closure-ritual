import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import instagramIcon from "@/assets/instagram-icon.png";
import shiranBg from "@/assets/shiran-bg.png";
import whatsappIcon from "@/assets/whatsapp-icon.png";
import logo from "@/assets/logo.png";
import closingBg from "@/assets/closing-bg.png";
import portrait from "@/assets/portrait.png";
import ProgressBar from "@/components/ritual/ProgressBar";
import GoldHeart from "@/components/ritual/GoldHeart";
import { useRitual } from "@/contexts/RitualContext";
import { FileDown } from "lucide-react";
import FooterCredit from "@/components/ritual/FooterCredit";

const ClosingPage = () => {
  const navigate = useNavigate();
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const hasConfettied = useRef(false);
  const { resource, situation, aiResponse, selectedAffirmation } = useRitual();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    if (hasConfettied.current) return;
    hasConfettied.current = true;
    const colors = ["#c7a457", "#f0dfa0", "#b38728", "#e8d48b"];
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors });
  }, []);

  const handleShare = () => {
    const text = "סיימתי את הטקס של קלוז׳ר 👑✨ #קלוז׳ר #חופשפנימי";
    const url = window.location.origin;
    if (navigator.share) {
      navigator.share({ title: "קלוז׳ר", text, url }).catch(() => {
        window.open("https://www.instagram.com/shiran_cohen_abekasis/", "_blank");
      });
    } else {
      window.open("https://www.instagram.com/shiran_cohen_abekasis/", "_blank");
    }
  };

  const generatePDF = () => {
    const content = `
<!DOCTYPE html>
<html dir="rtl" lang="he">
<head>
<meta charset="UTF-8">
<style>
@import url('https://fonts.googleapis.com/css2?family=Heebo:wght@400;700;900&display=swap');
body { font-family: 'Heebo', sans-serif; direction: rtl; padding: 40px; color: #024359; max-width: 700px; margin: 0 auto; }
h1 { text-align: center; font-size: 36px; background: linear-gradient(135deg, #c7a457, #f0dfa0, #b38728); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
h2 { color: #024359; border-bottom: 2px solid #c7a457; padding-bottom: 8px; margin-top: 32px; }
.section { background: #f7f2ee; border-radius: 12px; padding: 20px; margin: 16px 0; border-right: 4px solid #c7a457; }
.footer { text-align: center; margin-top: 40px; color: #e9ac9b; font-size: 14px; }
.gold-line { height: 2px; background: linear-gradient(90deg, #c7a457, #f0dfa0, #b38728); margin: 24px 0; }
</style>
</head>
<body>
<h1>קלוז׳ר — סיכום הטקס שלך 👑</h1>
<div class="gold-line"></div>

<h2>שלב 1 · המשאב שבחרת</h2>
<div class="section">${resource || "לא הוזן"}</div>

<h2>שלב 2 · הסיטואציה שלך</h2>
<div class="section">${situation || "לא הוזנה"}</div>

<h2>שלב 2 · תשובת AI</h2>
<div class="section">${aiResponse || "לא התקבלה"}</div>

<h2>שלב 4 · האפירמציה שנבחרה</h2>
<div class="section">${selectedAffirmation || "לא נבחרה"}</div>

<div class="gold-line"></div>
<div class="footer">
<p>באהבה, שירן 👑</p>
<p>להיות-למרות | שירן כהן אבקסיס</p>
</div>
</body>
</html>`;

    const blob = new Blob([content], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const printWindow = window.open(url, "_blank");
    if (printWindow) {
      printWindow.onload = () => {
        setTimeout(() => {
          printWindow.print();
        }, 500);
      };
    }
  };

  return (
    <>
      <ProgressBar />
      <div className="min-h-screen pt-16">
        <div
          className="relative bg-cover bg-no-repeat md:bg-fixed min-h-screen"
          style={{ backgroundImage: `url(${shiranBg})`, backgroundPosition: "center 40%" }}
        >
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(238, 227, 201, 0.7)" }} />
          <div className="relative max-w-3xl mx-auto px-6 pt-12 pb-16">
            {/* Back button */}
            <div className="mb-6">
              <button
                onClick={() => navigate("/stage/5")}
                className="font-body text-sm text-primary/80 hover:text-primary hover:underline flex items-center gap-1"
              >
                → חזרה לשלב 5
              </button>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <div className="w-16 h-px mx-auto mb-8" style={{ background: "linear-gradient(90deg, #c7a457, #f0dfa0, #b38728)" }} />

              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-2 flex items-center justify-center gap-2">
                ממני אלייך <GoldHeart />
              </h2>
              <p className="italic text-primary text-lg mb-8" style={{ fontFamily: "'Assistant', sans-serif" }}>
                ועוד הפתעה קטנה למטה ✨
              </p>

              <div className="space-y-4 font-body text-lg leading-loose max-w-2xl mx-auto text-foreground">
                <p>אהובה, אני שולחת אותך כשעשית צעד כדי להחזיק את ההגה של החיים שלך בידיים שלך.</p>
                <p>אני מאחלת לך שתדעי להפריד בין הציפיות של אחרים לבין הרצון המזוקק שלך.</p>
                <p>שתזכרי שאת לא צריכה אישור מאף אחד כדי להיות <strong className="font-bold text-primary">ראויה</strong>, <strong className="font-bold text-primary">אהובה</strong> ו<strong className="font-bold text-primary">בטוחה</strong>.</p>
                <p>
                  שתמצאי את הרגעים האלו שבהם את מביטה פנימה ויודעת –
                  <br />אני כאן, אני חיה, ויש לי בעלות על הדרך שלי.
                </p>
                <p>
                  צאי לחופשי, לא כי המדבר נגמר, אלא כי מצאת את הדרך שלך בתוכו.
                  <br />מאחלת לך חופש פנימי, תשוקה וחיוּת ואת האומץ להיות מי שאת.
                </p>
                <p className="font-heading font-bold text-xl mt-8">באהבה, שירן 👑</p>
              </div>

              <img src={portrait} alt="שירן כהן אבקסיס" className="w-28 h-28 rounded-full object-cover mx-auto mt-10 mb-4 shadow-lg border-2 border-accent/40" />
              <img src={logo} alt="לחיות בעלות - שירן כהן אבקסיס" className="w-28 mx-auto mb-8" />

              {/* PDF Download */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="mb-8"
              >
                <button
                  onClick={generatePDF}
                  className="inline-flex items-center gap-2 font-heading font-bold px-8 py-3 rounded-lg hover:opacity-90 transition-all shadow-lg text-white"
                  style={{ backgroundColor: "#f8573a" }}
                >
                  <FileDown className="w-5 h-5" />
                  הורידי סיכום של הטקס שלך
                </button>
              </motion.div>

              {/* Feedback / Share card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="gold-gradient-border rounded-xl p-6 frosted-glass max-w-lg mx-auto mt-8 backdrop-blur-md"
                style={{ backgroundColor: "rgba(255, 255, 255, 0.45)" }}
              >
                {!submitted ? (
                  <div className="space-y-4">
                    <h3 className="font-heading text-lg font-bold text-accent">
                      ✨ שתפי את החוויה שלך
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      איך הרגשת? מה היה הרגע החזק ביותר? התחושות שלך חשובות לי 💛
                    </p>
                    <textarea
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      placeholder="כתבי כאן את התחושות שלך..."
                      className="w-full min-h-[100px] p-4 rounded-lg border-2 border-accent/30 bg-background font-body text-foreground text-sm leading-relaxed resize-y focus:outline-none focus:ring-2 focus:ring-accent/50 placeholder:text-muted-foreground"
                    />
                    <div className="flex gap-3 justify-center">
                      <button
                        onClick={() => {
                          setSubmitted(true);
                          // Save feedback to localStorage
                          try {
                            const existing = JSON.parse(localStorage.getItem("closure-feedbacks") || "[]");
                            existing.push({ feedback, date: new Date().toISOString() });
                            localStorage.setItem("closure-feedbacks", JSON.stringify(existing));
                          } catch {}
                        }}
                        disabled={!feedback.trim()}
                        className="font-heading font-bold px-6 py-2.5 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 text-white"
                        style={{ background: "linear-gradient(135deg, #c7a457, #f0dfa0, #b38728)" }}
                      >
                      שלחי 🤍
                      </button>
                      <button
                        onClick={handleShare}
                        className="border-2 border-primary text-primary font-heading font-bold px-6 py-2.5 rounded-lg hover:bg-primary/10 transition-colors"
                      >
                        שתפי באינסטגרם 📸
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center space-y-3 py-4">
                    <p className="font-heading text-xl text-accent">תודה רבה! 💛</p>
                    <p className="text-muted-foreground text-sm">המילים שלך חשובות לי. חג שמח!</p>
                    <button
                      onClick={handleShare}
                      className="border-2 border-primary text-primary font-heading font-bold px-6 py-2.5 rounded-lg hover:bg-primary/10 transition-colors mt-2"
                    >
                      שתפי באינסטגרם 📸
                    </button>
                  </div>
                )}
              </motion.div>

              {/* Back to stages button */}
              <div className="text-center mt-6">
                <button
                  onClick={() => navigate("/stages")}
                  className="font-heading font-bold text-sm px-8 py-3 rounded-lg hover:opacity-90 transition-all shadow-lg text-white"
                  style={{ background: "linear-gradient(135deg, #c7a457, #f0dfa0, #b38728)" }}
                >
                  בחזרה לתחילת הטקס ✨
                </button>
              </div>

              <p className="font-heading font-bold text-primary text-base mt-10 mb-4">
                אם תרצי להמשיך את הדרך תוכלי למצוא אותי פה:
              </p>

              <div className="flex items-center justify-center gap-8">
                <a href="https://www.instagram.com/shiran_cohen_abekasis/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors">
                  <img src={instagramIcon} alt="Instagram" className="w-8 h-8 rounded-lg object-cover" />
                  <span className="font-body text-sm">בואי נפגש גם כאן</span>
                </a>
                <a href="https://chat.whatsapp.com/JMBD5qeG" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors">
                  <img src={whatsappIcon} alt="WhatsApp" className="w-8 h-8 rounded-lg object-cover" />
                  <span className="font-body text-sm">הצטרפי בחינם לקהילה</span>
                </a>
              </div>
            </motion.div>
            <FooterCredit />
          </div>
        </div>
      </div>
    </>
  );
};

export default ClosingPage;
