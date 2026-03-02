import { BookOpen, Users, Monitor } from "lucide-react";

const pillars = [
  {
    icon: BookOpen,
    title: "Robot Di stand",
    description:
      "Robot yang ada di stand Smk Ti bali global itu terdapat banyak jenis robot, yaitu Robot sumobot, line follower, mesatua bali, Robot anjing, dsb.",
  },
  {
    icon: Users,
    title: "Manfaat yang saya dapat",
    description:
      "Setelah saya mengunjungi stand Smk Ti Bali Global Denpasar saya jadi mengetahui terdapat banyak jenis robot yang ada, beserta fungsi dari robot robot tersebut. ",
  },
  {
    icon: Monitor,
    title: "Inovasi",
    description:
      "DI stand Smk Ti Bali Global Denpasar Terdapat banyak inovasi baru seperti: terdapat vr yang dapat digunakan, terdapat game yang di buat oleh anak jurusan rpl, Dsb.",
  },
];

const AcademicSection = () => {
  return (
    <section id="academics" className="bg-secondary py-24 md:py-32">
      <div data-aos="fade-down" className="container mx-auto px-6">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold mb-3">
            Penjelasan
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
            Tentang Apa Saja Yang Ada
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
          {pillars.map((pillar, i) => (
            <div
              key={pillar.title}
              className="card-academic rounded-lg p-8 text-center opacity-0 animate-fade-up"
              style={{ animationDelay: `${0.2 + i * 0.15}s` }}
            >
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                <pillar.icon className="h-7 w-7 text-gold" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                {pillar.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AcademicSection;
