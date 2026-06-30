import heroBackground from "@/assets/hero-bg.png";

const RitualHeader = () => {
  return (
    <header
      className="relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${heroBackground})` }}
    >
      <div className="absolute inset-0 bg-primary/85" />
      <div className="relative max-w-3xl mx-auto px-6 pt-16 pb-12 text-center">
        <h1 className="font-heading text-6xl md:text-7xl font-black tracking-tight mb-8 gold-gradient-text">
          קלוז׳ר
        </h1>

        <button className="inline-block bg-primary text-primary-foreground font-heading font-bold text-lg px-10 py-4 rounded-lg hover:opacity-90 transition-opacity mb-12 shadow-md border border-accent/30">
          לחצי עלי כדי להתחיל את הטקס
        </button>

        <div className="aspect-video w-full bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center mb-12 border border-white/20">
          <span className="text-white/60 font-body text-sm">[ Video Placeholder ]</span>
        </div>

        <p className="font-body text-lg md:text-xl leading-loose text-primary-foreground max-w-2xl mx-auto">
          בניתי לך תהליך קצר ומדויק. אנחנו לא הולכות לחפור שנים בטיפול, אנחנו הולכות לעשות קלוז'ר ולשחרר את מה שעדיין ממשיך לאחוז בך, ואת בו. כדי שתוכלי לחיות את החיים האלו מתוך תחושה שאת חופשייה, ראויה ובעלת ערך (גבוה כן?).
        </p>

        <div className="w-16 h-px bg-accent mx-auto mt-12" />
      </div>
    </header>
  );
};

export default RitualHeader;
