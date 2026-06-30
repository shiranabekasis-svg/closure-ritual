import { useEffect, useRef, useState } from "react";
import GoldHeart from "@/components/ritual/GoldHeart";
import instagramIcon from "@/assets/instagram-icon.png";
import whatsappIcon from "@/assets/whatsapp-icon.png";
import logo from "@/assets/logo.png";
import closingBg from "@/assets/closing-bg.png";
import portrait from "@/assets/portrait.png";

const RitualClosing = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={sectionRef}
      className="bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${closingBg})` }}
    >
      <div className={`max-w-3xl mx-auto px-6 pt-6 pb-16 text-center transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="w-16 h-px bg-accent mx-auto mb-8" />

        <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-8 flex items-center justify-center gap-2">
          ממני אלייך <GoldHeart />
        </h2>

        <div className="space-y-4 font-body text-lg leading-loose max-w-2xl mx-auto text-foreground">
          <p>
            אהובה, אני שולחת אותך כשעשית צעד כדי להחזיק את ההגה של החיים שלך בידיים שלך.
          </p>
          <p>
            אני מאחלת לך שתדעי להפריד בין הציפיות של אחרים לבין הרצון המזוקק שלך.
          </p>
          <p>
            שתזכרי שאת לא צריכה אישור מאף אחד כדי להיות ראויה, אהובה ובטוחה.
          </p>
          <p>
            שתמצאי את הרגעים האלו סביב שולחן החג, או בתוך הלבד, שבהם את מביטה פנימה ויודעת –
            <br />
            אני כאן, אני חיה, ויש לי בעלות על הדרך שלי.
          </p>
          <p>
            צאי לחופשי, לא כי המדבר נגמר, אלא כי מצאת את הדרך שלך בתוכו.
            <br />
            חג של חופש פנימי, חג של חיוּת, חג של בעלות מלאה על מי שאת.
          </p>
          <p className="font-heading font-bold text-xl mt-8">
            באהבה, שירן 👑
          </p>
        </div>

        <img
          src={portrait}
          alt="שירן כהן אבקסיס"
          className="w-28 h-28 rounded-full object-cover mx-auto mt-10 mb-4 shadow-lg border-2 border-accent/40"
        />

        <img src={logo} alt="לחיות בעלות - שירן כהן אבקסיס" className="w-28 mx-auto mb-8" />

        <div className="flex items-center justify-center gap-8 mt-8">
          <a href="https://www.instagram.com/shiran_cohen_abekasis/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors">
            <img src={instagramIcon} alt="Instagram" className="w-8 h-8 rounded-lg object-cover" />
            <span className="font-body text-sm">בואי נפגש גם כאן</span>
          </a>
          <a href="https://chat.whatsapp.com/JMBD5qeG" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors">
            <img src={whatsappIcon} alt="WhatsApp" className="w-8 h-8 rounded-lg object-cover" />
            <span className="font-body text-sm">הצטרפי בחינם לקהילה</span>
          </a>
        </div>

        <div className="mt-12 h-px bg-border" />
      </div>
    </footer>
  );
};

export default RitualClosing;
