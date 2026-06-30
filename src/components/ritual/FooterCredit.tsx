const FooterCredit = ({ light = false }: { light?: boolean }) => (
  <div className="w-full text-center py-4 mt-8">
    <p className={`font-body text-sm ${light ? "text-white/70" : "text-primary"}`}>
      נוצר על ידי להיות-למרות | שירן כהן אבקסיס
    </p>
  </div>
);

export default FooterCredit;
