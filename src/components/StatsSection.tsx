const stats = [
  { value: "200+", label: "Jumlah murid yang berkunjung" },
  { value: "50+", label: "Jumlah stand" },
  { value: "100%", label: "Persentase Kebahagiaan" },
];

const StatsSection = () => {
  return (
    <section id="stats" className="bg-primary py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-4xl mx-auto text-center">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="opacity-0 animate-count-up"
              style={{ animationDelay: `${0.2 + i * 0.15}s` }}
            >
              <p className="font-heading text-4xl md:text-5xl font-bold text-gold">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-medium uppercase tracking-wider text-cream/70">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
