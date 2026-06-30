import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const StageThree = () => {
  return (
    <div className="space-y-6 pb-4 animate-accordion-content">
      <p className="leading-loose">
        המטרה היא לא רק 'לדעת' אלא לפרוק מהגוף.
        עבור לטקס כתיבה וביעור החמץ הרגשי, שבו נשאיר את המשא במצרים. את הולכת לכתוב את מה שחונק אותך ולבצע פעולה פיזית של פרידה.
      </p>
      <p className="leading-loose">
        ממש כמו ביציאת מצרים וקריעת ים סוף, הגעת לרגע שבו מתחיל רגע השחרור ממי וממה שמכביד עליך.
      </p>
      <p className="leading-loose">
        כתיבה היא כלי עוצמתי ומדיטטיבי שמאפשר לך לעקוף את התת מודע, את השומרים ואת ההגנות שלך, לפגוש את עצמך ואת הפצע שלך ולהתחיל להביא לו ריפוי.
      </p>
      <p className="leading-loose">
        התהליך הזה בנוי בשלושה חלקים. הוא נועד לקחת אותך מההצפה הרגשית והפריקה לעבר סדר והרפייה ממה שכבר רוצה להשתחרר. זה לא מכתב שנשלח, זה מכתב של "קלוז׳ר" פנימי. ואת לא צריכה אישור מאף אחד כדי לצאת לחופשי, להרגיש חופשיה ולחיות בחופשיות.
      </p>
      <p className="leading-loose">
        המטרה של הכתיבה היא לאפשר לך ולגוף לפרוק, להרפות ולשחרר את האחיזה מהסיפור של הפצע, להתבונן בדפוס שמנהל אותך כדי להתחיל לתפוס את עצמך על חם במציאות, להפסיק להיות מופעלת מהמקום הזה ולהתחיל לשבור את הסייקל. תזכרי שדפוסים ופצעים לא נעלמים מאיתנו. אלא הם יורדים בעוצמות שלהם ובכמה הם מפעילים אותנו.
      </p>
      <p className="leading-loose font-bold">
        הצעד הראשון ממש כאן- עברי שלב שלב, בלי לדלג או לקפוץ 😉
      </p>

      <Accordion type="single" collapsible className="space-y-3 mt-8">
        <AccordionItem value="anchor" className="gold-gradient-border rounded-lg frosted-glass px-5 overflow-hidden shadow-lg">
          <AccordionTrigger className="font-heading text-lg font-bold text-primary hover:no-underline py-4">
            מרחב ועוגן
          </AccordionTrigger>
          <AccordionContent className="leading-loose animate-accordion-content">
            <p>
              קחי לך 20 דק׳, צרי לך מרחב של שקט, סגרי את הדלת (של האוטו, של החדר, של המרחב שבו את יושבת), סדרי לך את הספייס כדי שיהיה לך נוח. תביאי לך דף חלק בלי שורות, עט שכייף לכתוב איתו ומשהו לשתות. עוגן: הדליקי נר (זה ישמש אותך גם עבור ״ביעור החמץ״ וגם למרחב הטקסי), את יכולה להביא חפץ שאת אוהבת שיהווה עבורך משאב שיתן לך כוח- או כל דבר אחר שמסמן למוח- ״עכשיו עושים עבודה״.
            </p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="part-a" className="gold-gradient-border rounded-lg frosted-glass px-5 overflow-hidden shadow-lg">
          <AccordionTrigger className="font-heading text-lg font-bold text-primary hover:no-underline py-4">
            חלק א': הַפְּרִיקָה – לכתוב מהבטן
          </AccordionTrigger>
          <AccordionContent className="leading-loose space-y-4 animate-accordion-content">
            <p>
              כאן את פונה אל הדמות או הקול שזיהית בשלב 2 (בין אם זו אמא, האקס, הדפוס או החלק של המבקרת הפנימית או כל חלק אחר).
            </p>
            <p className="font-bold">הנחיה:</p>
            <p>
              תכתבי הכל. בלי פילטרים, בלי צנזורה, בלי להיות "ילדה טובה", בלי שיצא ״יפה״. תכתבי את כל מה שחונק אותך: הכעס, העלבון, האשמה והכאב. את המקומות שבהם הרגשת שקופה, הפעמים שוויתרת על עצמך כדי שהם יהיו מרוצים.
            </p>
            <p>
              אף אחד לא קורא את זה. זה רק בשבילך להביא את האמת האמיתית, תו״כ שאת במרחב מוחזק. אז שפכי הכל!
            </p>
            <p>
              תזכרי שהנייר סופג הכל והמטרה היא להוציא את ״החמץ״ מהמערכת אל הדף.
            </p>
            <p className="font-bold">הנה כמה שאלות מנחות:</p>
            <ul className="list-disc list-inside space-y-1 pr-4">
              <li>מה כואב לך?</li>
              <li>מה מעליב אותך?</li>
              <li>על מה את כועסת?</li>
              <li>איזה עוד רגשות עולים בך?</li>
              <li>איפה הרגשת שביטלת את עצמך?</li>
              <li>על מה את מתחרטת?</li>
              <li>מה היית רוצה להגיד שמעולם לא אמרת?</li>
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="part-b" className="gold-gradient-border rounded-lg frosted-glass px-5 overflow-hidden shadow-lg">
          <AccordionTrigger className="font-heading text-lg font-bold text-primary hover:no-underline py-4">
            חלק ב': הַמִּיּוּן – מה שלי ומה לא
          </AccordionTrigger>
          <AccordionContent className="leading-loose space-y-4 animate-accordion-content">
            <p>
              המטרה כאן היא ליצור הפרדה בין הקולות שלך לקולות שקיימים אבל נטמעו בך.
              כדי שבעת הרגע, כשהקול הפוצע יעלה - תוכלי לעצור ולשאול את עצמך:
              ״רגע, זה הקול שלי או שזה משהו שהושם עלי? האם אני רוצה לשמר את הקול הזה ולהמשיך את הסיפור שלו או לעצור ולתת לו ללכת?״
            </p>
            <p className="font-bold">הנחיה: קפלי את הדף לשניים או ציירי קו באמצע.</p>
            <div className="grid md:grid-cols-2 gap-6 mt-4">
              <div className="bg-muted p-5 rounded-lg">
                <p className="font-heading font-bold mb-2">בצד אחד (שלהם):</p>
                <p>מה האכזבה שלהם? מה הפחדים שלהם? מה האחריות של מי שהכאיב ופגע בך? של מי הקול של הפצע שמפעיל אותך? מה הכאב שלהם? מה הציפיות שלהם?</p>
                <p className="text-muted-foreground mt-3 text-sm italic">
                  (לדוגמה: "האכזבה של אמא מהחיים שלה היא שלה. זה לא התפקיד שלי לתקן אותה.")
                </p>
              </div>
              <div className="bg-muted p-5 rounded-lg">
                <p className="font-heading font-bold mb-2">בצד השני (שלי):</p>
                <p>מה אני לוקחת בחזרה? איזה חלק ממני השארתי אצלם ואני רוצה אותו הביתה?</p>
                <p className="text-muted-foreground mt-3 text-sm italic">
                  (דוגמה: אני לוקחת בחזרה את הזכות להחליט על הזמן שלי. אני לוקחת בחזרה – את הקול שלי, את הביטחון שלי. אני לוקחת בחזרה את האור/הכוח שהפקדתי אצלך.)
                </p>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="part-c" className="gold-gradient-border rounded-lg frosted-glass px-5 overflow-hidden shadow-lg">
          <AccordionTrigger className="font-heading text-lg font-bold text-primary hover:no-underline py-4">
            חלק ג': הַפְּרִידָה – מכתב "החזרת האחריות"
          </AccordionTrigger>
          <AccordionContent className="leading-loose space-y-4 animate-accordion-content">
            <p>
              מתוך כל מה שעלה בחלק ב׳, כתבי קטע קצר וממוקד. תכתבי 3-4 משפטים שמתחילים במילים:
            </p>
            <ul className="space-y-2 pr-4 text-foreground/90">
              <li>"אני רואה שסחבתי עבורך את..."</li>
              <li>"אני מבינה עכשיו שזה שייך לך, ולכן אני משאירה את זה כאן."</li>
              <li>"אני משחררת את עצמי מהצורך להוכיח לך ש..."</li>
              <li>"אני יוצאת לחופשי עם בעלות מלאה על החיים שלי."</li>
              <li>"אני משחררת אותי מהצורך לתקן אותך/לרצות אותך"</li>
              <li>"זה מה שנתת לי, זה מה שלקחתי, וזה מה שאני משאירה כאן היום".</li>
            </ul>
            <p className="text-muted-foreground text-sm italic">
              (דוגמה: אני מחזירה לך את האשמה/הכאב/הביקורת. זה שלך. "אמא, אני רואה את הכאב שלך, אבל אני מחזירה לך את האחריות עליו. זה לא התפקיד שלי לתקן אותך.")
            </p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="biur" className="gold-gradient-border rounded-lg frosted-glass px-5 overflow-hidden shadow-lg">
          <AccordionTrigger className="font-heading text-lg font-bold text-primary hover:no-underline py-4">
            הַבִּעוּר
          </AccordionTrigger>
          <AccordionContent className="leading-loose space-y-4 animate-accordion-content">
            <p>
              הגענו לסוף תהליך הכתיבה.
              אין באמת צורך שתקראי את מה שכתוב.
              אלא תישארי בתחושת הזיכוך, ההתעלות והפריקה ותמשיכי אותה.
            </p>
            <p>
              קחי את המכתב, זה המשא שאת לא לוקחת איתך הלאה. בחרי איך את משאירה אותו במצרים:
            </p>
            <div className="space-y-3 pr-4">
              <p><strong>קריעה:</strong> תקרעי אותו לחתיכות קטנות מאוד. תרגישי את הכוח בידיים ואת פירוק המועקה.</p>
              <p><strong>שריפה:</strong> תשרפי אותו בבטחה בתוך קערה (כמו ביעור חמץ). תראי איך הכאב הכבד הופך לאפר קליל.</p>
              <p><strong>השלכה:</strong> קפלי אותו וזרקי אותו לפח מחוץ לבית. אל תסתכלי אחורה.</p>
            </div>
            <p>
              הפעולה הפיזית הזו "משכנעת" את המוח שמשהו הסתיים באמת. מעין סמליות של ביעור חמץ.
            </p>
            <p>
              ברגע שסיימת, תשטפי פנים במים קרים. תרגישי את המים על הפנים שלך. אל תמהרי. אם את רוצה אפשר לעשות את זה גם עם קערה מלאה בקרח כדי לווסת את הגוף ודפיקות הלב.
            </p>
            <p>
              תרגישי את הרצפה ואת היציבות שיש מתחתייך. תרגישי את המשקל שירד.
            </p>
            <p>
              המקום שהתפנה הוא המקום שבו יוכל להיכנס חדש שאת בוחרת. מקום שבו תוכל שוב לבעור האש הפנימית, מקום אליו יצמחו הכוחות, האומץ והביטחון הפנימי ותחושת החיות.
            </p>
            <p className="font-bold">
              כדי שבאמת תוכלי להטמיע את זה בחיים שלך, עברי לשלב 4.
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default StageThree;
