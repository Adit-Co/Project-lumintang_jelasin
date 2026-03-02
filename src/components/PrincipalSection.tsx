import principalImg from "@/assets/principal.jpg";
import CIO from "@/assets/AKUU.jpeg";

const PrincipalSection = () => {
  return (
    <section id="story" className="bg-background py-24 md:py-32">
      <div data-aos="fade-down" className="container mx-auto px-6">
        <div className="mx-auto max-w-4xl flex flex-col md:flex-row items-center gap-12 md:gap-16">
          {/* Portrait */}
          <div className="shrink-0">
            <div className="relative">
              <div className="absolute -inset-3 rounded-full border border-gold/20" />
              <img
                src={CIO}
                alt="Dr. Richard Harrington, Principal"
                className="h-56 w-56 rounded-full object-cover shadow-xl"
              />
            </div>
          </div>

          {/* Quote */}
          <div>
            <div className="mb-4 font-heading text-5xl leading-none text-gold">
              "
            </div>
            <blockquote className="font-sans text-xl md:text-2xl italic leading-relaxed text-foreground/90">
              Hidup bukan tentang menghindari badai, tapi tentang belajar menari
              di tengah hujan. Hari ini mungkin terasa penuh kesulitan, tapi
              ingatlah, setiap kesulitan adalah guru yang membentukmu menjadi
              lebih kuat. Esok adalah kanvas kosong, tempat kau bisa melukis
              mimpi-mimpi yang hari ini terasa jauh.
            </blockquote>
            <div className="mt-6 border-l-2 border-gold pl-4">
              <p className="font-semibold text-foreground">
                I Putu Rikz Aditya Sumanjaya
              </p>
              <p className="text-sm text-muted-foreground">
                Founder Pt Ambatukam
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrincipalSection;
