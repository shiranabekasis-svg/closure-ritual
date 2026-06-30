import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import StageLayout from "@/components/ritual/StageLayout";
import ScrollReveal from "@/components/ritual/ScrollReveal";
import WritingTimer from "@/components/ritual/WritingTimer";
import GoldHeart from "@/components/ritual/GoldHeart";
import stage1Bg from "@/assets/stage1-bg.png";

const TOTAL_STEPS = 6;

const stepTitles = [
  "חלק א': הפריקה — לכתוב מהבטן",
  "חלק ב': הסידור — עבודת חלקים",
  "חלק ג': המיון — מה שלי ומה שלהם",
  "חלק ד': הפרידה — עדות לעצמי",
  "חלק ה': החזרת האחריות",
  "חלק ו': השחרור",
];

const Stage3Page = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const goNext = () => {
    if (currentStep < TOTAL_STEPS - 1) {
      setCurrentStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goPrev = () => {
    if (currentStep > 0) {
      setCurrentStep((s) => s - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <StageLayout stageNum={3} title="השחרור" backgroundImage={stage1Bg} hideDefaultComplete={currentStep < TOTAL_STEPS - 1}>
      {/* Intro text — always visible */}
      {currentStep === 0 && (
        <>
          <ScrollReveal>
            <blockquote className="border-r-4 border-accent pr-4 py-2 text-lg font-heading italic text-primary">
              <span className="text-primary">המטרה היא לא רק 'לדעת' אלא לפרוק מהגוף.</span>
            </blockquote>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <p className="leading-loose">
              הגעת לרגע שבו מתחיל רגע <strong className="text-primary">השחרור</strong> ממי וממה שמכביד עליך.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="leading-loose">
              כתיבה היא כלי <strong className="text-primary">עוצמתי ומדיטטיבי</strong> שמאפשר לך לעקוף את התת מודע, את השומרים ואת ההגנות שלך, לפגוש את עצמך ואת הפצע שלך ולהתחיל להביא לו ריפוי.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.25}>
            <div className="rounded-xl p-5 gold-gradient-border" style={{ backgroundColor: "#ffffff" }}>
              <p className="leading-loose">
                נעבור לטקס כתיבה שיעזור לך לכתוב את שעל ליבך, לפרק את הקולות ולעשות קלוז׳ר, כדי להשאיר את המשא מאחור.
              </p>
              <p className="leading-loose mt-3">
                התהליך הזה בנוי בשישה חלקים. הוא נועד לקחת אותך מההצפה הרגשית והפריקה לעבר סדר והרפייה ממה שכבר רוצה להשתחרר. זה לא מכתב שנשלח, זה מכתב של <strong className="text-primary">"קלוז׳ר"</strong> פנימי.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <p className="leading-loose">
              את לא צריכה אישור מאף אחד כדי לצאת לחופשי, להרגיש חופשיה ולחיות בחופשיות.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.35}>
            <p className="leading-loose">
              המטרה של הכתיבה היא לאפשר לך ולגוף לפרוק, להרפות ולשחרר את האחיזה מהסיפור של הפצע, להתבונן בדפוס שמנהל אותך כדי להתחיל לתפוס את עצמך על חם במציאות, להפסיק להיות מופעלת מהמקום הזה ולהתחיל <strong className="text-primary">לשבור את הסייקל</strong>.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <blockquote className="border-r-4 border-accent pr-4 py-2 text-sm text-muted-foreground italic">
              תזכרי שדפוסים ופצעים לא נעלמים מאיתנו. אלא הם יורדים בעוצמות שלהם ובכמה הם מפעילים אותנו.
            </blockquote>
          </ScrollReveal>

          {/* Anchor — moved above "הצעד הראשון" */}
          <ScrollReveal delay={0.43}>
            <div className="gold-gradient-border rounded-xl p-6 frosted-glass hover:shadow-[0_0_25px_rgba(199,164,87,0.15)] transition-shadow duration-300">
              <h3 className="font-heading text-lg font-bold text-primary mb-3">מרחב ועוגן</h3>
              <p className="leading-loose">
                קחי לך 20 דק׳, צרי לך מרחב של שקט, סגרי את הדלת (של האוטו, של החדר, של המרחב שבו את יושבת), סדרי לך את הספייס כדי שיהיה לך נוח.
                <br /><br />
                תביאי לך דף חלק בלי שורות, עט שכייף לכתוב איתו ומשהו לשתות.
                <br /><br />
                עוגן: הדליקי נר, את יכולה להביא חפץ שאת אוהבת שיהווה עבורך משאב שיתן לך כוח- או כל דבר אחר שמסמן למוח- ״עכשיו עושים עבודה״.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.45}>
            <p className="leading-loose font-bold text-center text-lg">
              הצעד הראשון ממש כאן — עברי שלב שלב, בלי לדלג או לקפוץ 😉
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.5}>
            <WritingTimer />
          </ScrollReveal>
        </>
      )}

      {/* Step indicator */}
      <div className="flex items-center justify-center gap-2 my-6">
        {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
          <button
            key={i}
            onClick={() => { setCurrentStep(i); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i === currentStep ? "bg-accent scale-125" : i < currentStep ? "bg-accent/60" : "bg-accent/20"
            }`}
          />
        ))}
      </div>
      <p className="text-center font-heading text-base font-bold text-primary mb-6">
        {stepTitles[currentStep]}
      </p>

      {/* Sub-step content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.35 }}
          className="space-y-6"
        >
          {currentStep === 0 && <StepOne />}
          {currentStep === 1 && <StepTwo />}
          {currentStep === 2 && <StepThree />}
          {currentStep === 3 && <StepFour />}
          {currentStep === 4 && <StepFive />}
          {currentStep === 5 && <StepSix />}
        </motion.div>
      </AnimatePresence>

      {/* Navigation buttons */}
      <div className="flex items-center justify-between mt-10 gap-4">
        {currentStep > 0 ? (
          <button
            onClick={goPrev}
            className="font-heading font-bold px-6 py-3 rounded-lg transition-all border-2 border-accent text-accent hover:bg-accent/10"
          >
            → חזרה לחלק הקודם
          </button>
        ) : (
          <div />
        )}
        {currentStep < TOTAL_STEPS - 1 && (
          <button
            onClick={goNext}
            className="font-heading font-bold text-lg px-8 py-3 rounded-lg transition-all shadow-lg hover:shadow-xl hover:scale-[1.02] text-white"
            style={{ background: "linear-gradient(135deg, #c7a457, #f0dfa0, #b38728)" }}
          >
            המשיכי לחלק הבא ←
          </button>
        )}
      </div>
    </StageLayout>
  );
};

/* ─── Sub-step components ─── */

const StepOne = () => (
  <div className="space-y-6">
    {/* Sensory Mapping */}
    <div className="gold-gradient-border rounded-xl p-6 frosted-glass hover:shadow-[0_0_25px_rgba(199,164,87,0.15)] transition-shadow duration-300">
      <h3 className="font-heading text-xl font-bold text-primary mb-4">🌀 מיפוי חושי</h3>
      <p className="leading-loose">
        עצמי עיניים. תני למשא הזה צורה ומרקם: מה הגודל שלו? איזה צליל יש לו? האם יש לו מרקם (קר? מחוספס?)? האם יש לו ריח של פעם?
      </p>
    </div>

    <p className="font-bold">הנחיה:</p>
    <p className="leading-loose">
      כאן את פונה אל הדמות או הקול שזיהית בשלב 2 (בין אם זו אמא, האקס, הדפוס או החלק של המבקרת הפנימית או כל חלק אחר).
    </p>
    <p className="leading-loose">
      תכתבי הכל. בלי פילטרים, בלי צנזורה, בלי להיות "ילדה טובה", בלי שיצא ״יפה״. תכתבי את כל מה שחונק אותך: הכעס, העלבון, האשמה והכאב. את המקומות שבהם הרגשת שקופה, הפעמים שוויתרת על עצמך כדי שהם יהיו מרוצים.
    </p>
    <p className="leading-loose">
      אף אחד לא קורא את זה. זה רק בשבילך להביא את האמת האמיתית, תו״כ שאת במרחב מוחזק. אז שפכי הכל!
    </p>
    <p className="leading-loose">
      תזכרי שהנייר סופג הכל והמטרה היא להוציא את זה מהסיסטם אל הדף.
    </p>

    <p className="font-bold">שאלות מנחות:</p>
    <ul className="space-y-2 pr-4">
      <li><GoldHeart /> מה כואב לך?</li>
      <li><GoldHeart /> מה מעליב אותך?</li>
      <li><GoldHeart /> על מה את כועסת?</li>
      <li><GoldHeart /> איזה עוד רגשות עולים בך?</li>
      <li><GoldHeart /> איפה הרגשת שביטלת את עצמך?</li>
      <li><GoldHeart /> על מה את מתחרטת?</li>
      <li><GoldHeart /> מה היית רוצה להגיד שמעולם לא אמרת?</li>
    </ul>
  </div>
);

const StepTwo = () => (
  <div className="space-y-6">
    <p className="leading-loose text-lg">
      כאן אנחנו עושות את הניתוח המקצועי של החלקים. עצרי ושאלי את החלק שבתוכך:
    </p>

    {/* Guided Questions */}
    <div className="gold-gradient-border rounded-xl p-6 frosted-glass hover:shadow-[0_0_25px_rgba(199,164,87,0.15)] transition-shadow duration-300">
      <h3 className="font-heading text-xl font-bold text-primary mb-4">💬 שאלות מודרכות לחלקים הפנימיים</h3>
      <div className="space-y-5 pr-4">
        <div className="bg-accent/5 rounded-lg p-4 border-r-2 border-accent">
          <p><GoldHeart /> <strong>הגנה:</strong></p>
          <p className="text-sm text-muted-foreground mt-1">'חלק יקר, ממה אתה מנסה להגן עלי כשאתה אוחז במשא הזה?'</p>
        </div>
        <div className="bg-accent/5 rounded-lg p-4 border-r-2 border-accent">
          <p><GoldHeart /> <strong>המחיר:</strong></p>
          <p className="text-sm text-muted-foreground mt-1">'מה המחיר שאני משלמת היום על זה שאתה עדיין מנהל את האירוע?'</p>
        </div>
        <div className="bg-accent/5 rounded-lg p-4 border-r-2 border-accent">
          <p><GoldHeart /> <strong>הצורך:</strong></p>
          <p className="text-sm text-muted-foreground mt-1">'מה הדבר היחיד שאתה צריך לשמוע ממני היום, מהאישה הבוגרת שאני, כדי שתוכל להרפות?'</p>
        </div>
        <div className="bg-accent/5 rounded-lg p-4 border-r-2 border-accent">
          <p><GoldHeart /> <strong>המקור:</strong></p>
          <p className="text-sm text-muted-foreground mt-1">'מה נכנס לי מהחוץ? מה בא מפצע ישן? האם הכאב הזה מרגיש ישן, כאילו הכרת אותו הרבה לפני הסיטואציה הזו?'</p>
        </div>
      </div>
    </div>
  </div>
);

const StepThree = () => (
  <div className="space-y-6">
    <p className="leading-loose">
      המטרה כאן היא ליצור הפרדה בין הקולות שלך לקולות שקיימים אבל נטמעו בך.
      כדי שבעת הרגע, כשהקול הפוצע יעלה - תוכלי לעצור ולשאול את עצמך:
    </p>
    <blockquote className="border-r-4 border-primary pr-4 py-2 italic text-primary">
      ״רגע, זה הקול שלי או שזה משהו שהושם עלי? האם אני רוצה לשמר את הקול הזה ולהמשיך את הסיפור שלו או לעצור ולתת לו ללכת?״
    </blockquote>
    <p className="font-bold">הנחיה: קפלי את הדף לשניים או ציירי קו באמצע.</p>
    <div className="grid md:grid-cols-2 gap-6 mt-4">
      <div className="p-5 rounded-lg" style={{ backgroundColor: "#faf8f5" }}>
        <p className="font-heading font-bold mb-2">בצד אחד (שלהם):</p>
        <p>מה האכזבה שלהם? מה הפחדים שלהם? מה האחריות של מי שהכאיב ופגע בך? של מי הקול של הפצע שמפעיל אותך? מה הכאב שלהם? מה הציפיות שלהם?</p>
        <p className="text-muted-foreground mt-3 text-sm italic">
          (לדוגמה: "האכזבה של אמא מהחיים שלה היא שלה. זה לא התפקיד שלי לתקן אותה.")
        </p>
      </div>
      <div className="p-5 rounded-lg" style={{ backgroundColor: "#faf8f5" }}>
        <p className="font-heading font-bold mb-2">בצד השני (שלי):</p>
        <p>מה אני לוקחת בחזרה? איזה חלק ממני השארתי אצלם ואני רוצה אותו הביתה?</p>
        <p className="text-muted-foreground mt-3 text-sm italic">
          (דוגמה: אני לוקחת בחזרה את הזכות להחליט על הזמן שלי. אני לוקחת בחזרה – את הקול שלי, את הביטחון שלי. אני לוקחת בחזרה את האור/הכוח שהפקדתי אצלך.)
        </p>
      </div>
    </div>
  </div>
);

const StepFour = () => (
  <div className="space-y-6">
    <blockquote className="border-r-4 border-primary pr-4 py-3 text-lg font-heading italic text-primary">
      אי אפשר להיפרד באמת בלי להסכים להתאבל על מה שלא היה ועל הפנטזיה שנגמרה. הפרידה היא לא רק מהכאב, היא מהתקווה שהעבר ישתנה.
    </blockquote>

    <div className="gold-gradient-border rounded-xl p-6 frosted-glass hover:shadow-[0_0_25px_rgba(199,164,87,0.15)] transition-shadow duration-300">
      <h3 className="font-heading text-xl font-bold text-primary mb-4">✍️ שאלות לרפלקציה</h3>
      <div className="space-y-5 pr-4">
        <div className="bg-accent/5 rounded-lg p-4 border-r-2 border-accent">
          <p><GoldHeart /> <strong>מה אני מאבדת כשאני משחררת את המשא?</strong></p>
          <p className="text-sm text-muted-foreground mt-1">(מה היה הרווח המשני שלי מלהישאר שם?)</p>
        </div>
        <div className="bg-accent/5 rounded-lg p-4 border-r-2 border-accent">
          <p><GoldHeart /> <strong>מה בכל זאת היה טוב בקשר או בסיטואציה הזו?</strong></p>
          <p className="text-sm text-muted-foreground mt-1">מה אהבת? מה תתגעגעי אליו?</p>
        </div>
        <div className="bg-accent/5 rounded-lg p-4 border-r-2 border-accent">
          <p><GoldHeart /> <strong>מה הייתי צריכה לקבל ולא קיבלתי מעולם?</strong></p>
          <p className="text-sm text-muted-foreground mt-1">(תני מקום לחסר).</p>
        </div>
        <div className="bg-accent/5 rounded-lg p-4 border-r-2 border-accent">
          <p><GoldHeart /> <strong>עכשיו כשאת יודעת מי החזיק את זה — מה את אומרת לו?</strong></p>
        </div>
      </div>
    </div>
  </div>
);

const StepFive = () => (
  <div className="space-y-6">
    <p className="leading-loose">
      מתוך כל מה שעלה, כתבי קטע קצר וממוקד. תכתבי 3-4 משפטים שמתחילים במילים:
    </p>
    <ul className="space-y-2 pr-4 text-foreground/90">
      <li><GoldHeart /> "אני רואה שסחבתי עבורך את..."</li>
      <li><GoldHeart /> "אני מבינה עכשיו שזה שייך לך, ולכן אני משאירה את זה כאן."</li>
      <li><GoldHeart /> "אני משחררת את עצמי מהצורך להוכיח לך ש..."</li>
      <li><GoldHeart /> "אני יוצאת לחופשי עם בעלות מלאה על החיים שלי."</li>
      <li><GoldHeart /> "אני משחררת אותי מהצורך לתקן אותך/לרצות אותך"</li>
      <li><GoldHeart /> "זה מה שנתת לי, זה מה שלקחתי, וזה מה שאני משאירה כאן היום".</li>
    </ul>
    <p className="text-muted-foreground text-sm italic">
      (דוגמה: אני מחזירה לך את האשמה/הכאב/הביקורת. זה שלך. "אמא, אני רואה את הכאב שלך, אבל אני מחזירה לך את האחריות עליו. זה לא התפקיד שלי לתקן אותך.")
    </p>
  </div>
);

const StepSix = () => (
  <div className="space-y-6">
    <p className="leading-loose">
      הגענו לסוף תהליך הכתיבה. אין באמת צורך שתקראי את מה שכתוב. אלא תישארי בתחושת הזיכוך, ההתעלות והפריקה ותמשיכי אותה.
    </p>
    <p className="leading-loose">
      קחי את המכתב, זה המשא שאת לא לוקחת איתך הלאה. בחרי בדרך שמתאימה לך:
    </p>
    <div className="space-y-3 pr-4">
      <p><GoldHeart /> <strong className="text-primary">קריעה:</strong> תקרעי אותו לחתיכות קטנות מאוד. תרגישי את הכוח בידיים ואת פירוק המועקה.</p>
      <p><GoldHeart /> <strong className="text-primary">שריפה:</strong> תשרפי אותו בבטחה בתוך קערה (כמו ביעור חמץ). תראי איך הכאב הכבד הופך לאפר קליל.</p>
      <p><GoldHeart /> <strong className="text-primary">השלכה:</strong> קפלי אותו וזרקי אותו לפח מחוץ לבית. אל תסתכלי אחורה.</p>
    </div>
    <blockquote className="border-r-4 border-primary pr-4 py-2 italic text-primary">
      הפעולה הפיזית הזו "משכנעת" את המוח שמשהו הסתיים באמת.
    </blockquote>

    {/* Somatic discharge */}
    <div className="gold-gradient-border rounded-xl p-6 frosted-glass hover:shadow-[0_0_25px_rgba(199,164,87,0.15)] transition-shadow duration-300">
      <h3 className="font-heading text-xl font-bold text-primary mb-4">🔥 פריקה גופנית</h3>
      <p className="leading-loose mb-4">
        טראומה יושבת ברקמות. כדי להשלים את השחרור, אנחנו חייבות להוציא את האנרגיה מהגוף.
      </p>
      <div className="space-y-4">
        <div className="bg-accent/5 rounded-lg p-4 border-r-2 border-accent">
          <p><strong>🫨 ניעור (Shaking):</strong></p>
          <p className="text-sm text-muted-foreground mt-1">נערי את כל הגוף במשך דקה. דמייני שאת מנערת מעלייך את האפר של מה ששרפת.</p>
        </div>
        <div className="bg-accent/5 rounded-lg p-4 border-r-2 border-accent">
          <p><strong>🤲 דחיפה (The Push):</strong></p>
          <p className="text-sm text-muted-foreground mt-1">עמדי מול קיר ודחפי אותו בכל הכוח. הרגישי את העוצמה חוזרת אלייך.</p>
        </div>
        <div className="bg-accent/5 rounded-lg p-4 border-r-2 border-accent">
          <p><strong>🌬️ נשיפת פורקן:</strong></p>
          <p className="text-sm text-muted-foreground mt-1">קחי שאיפה עמוקה והוציאי אותה עם קול 'אאאאההההה' גדול מהבטן. גם אם זה מביך או פדחני, תני לזה לצאת מהגוף.</p>
        </div>
      </div>
    </div>

    {/* Cooldown */}
    <p className="leading-loose">
      ברגע שסיימת, תשטפי פנים במים קרים. תרגישי את המים על הפנים שלך.
      <br />
      אל תמהרי.
    </p>
    <p className="leading-loose">
      אם את רוצה אפשר לעשות את זה גם עם קערה מלאה בקרח כדי לווסת את הגוף ודפיקות הלב.
    </p>
    <p className="leading-loose">
      תרגישי את הרצפה ואת היציבות שיש מתחתייך.
      <br />
      תרגישי את המשקל שירד.
    </p>
    <p className="leading-loose">
      המקום שהתפנה הוא המקום שבו יוכל להיכנס חדש שאת בוחרת. מקום שבו תוכל שוב <strong className="text-primary">לבעור האש הפנימית</strong>, מקום אליו יצמחו הכוחות, האומץ והביטחון הפנימי ותחושת החיות.
    </p>
  </div>
);

export default Stage3Page;
