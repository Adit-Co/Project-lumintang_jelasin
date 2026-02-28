import principalImg from "@/assets/principal.jpg";

const PrincipalSection = () => {
  return (
    <section id="story" className="bg-background py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-4xl flex flex-col md:flex-row items-center gap-12 md:gap-16">
          {/* Portrait */}
          <div className="shrink-0">
            <div className="relative">
              <div className="absolute -inset-3 rounded-full border border-gold/20" />
              <img
                src={principalImg}
                alt="Dr. Richard Harrington, Principal"
                className="h-56 w-56 rounded-full object-cover shadow-xl"
              />
            </div>
          </div>

          {/* Quote */}
          <div>
            <div className="mb-4 font-heading text-5xl leading-none text-gold">"</div>
            <blockquote className="font-heading text-xl md:text-2xl italic leading-relaxed text-foreground/90">
              Education is not merely about academic achievement — it is about
              igniting curiosity, nurturing empathy, and empowering every child to
              leave a meaningful mark on the world.
            </blockquote>
            <div className="mt-6 border-l-2 border-gold pl-4">
              <p className="font-semibold text-foreground">Dr. Richard Harrington</p>
              <p className="text-sm text-muted-foreground">
                Principal & Founding Director
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrincipalSection;
