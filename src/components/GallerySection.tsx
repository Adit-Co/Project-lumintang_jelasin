import galleryLab from "@/assets/gallery-lab.jpg";
import gallerySports from "@/assets/gallery-sports.jpg";
import galleryEvents from "@/assets/gallery-events.jpg";
import galleryLibrary from "@/assets/gallery-library.jpg";
import Robotkiri from "@/assets/Robotkiri.jpg";

const images = [
  {
    src: galleryLab,
    alt: "Students working in the science laboratory",
    label: "Foto Full Robot",
  },
  {
    src: gallerySports,
    alt: "Students playing sports on campus",
    label: "Stand Alaya",
  },
  {
    src: galleryEvents,
    alt: "Cultural performance in the auditorium",
    label: "Line Follower",
  },
  {
    src: galleryLibrary,
    alt: "Students studying in the modern library",
    label: "Sumo Bot",
  },
  {
    src: Robotkiri,
    alt: "Students studying in the modern library",
    label: "Full Robot",
  },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="bg-background py-24 md:py-32">
      <div className="container mx-auto px-6 " data-aos="fade-down">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold mb-3">
            Dokumentasi
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
            Ini adalah foto dokumentasi
          </h2>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {images.map((img, i) => (
            <div
              key={img.label}
              className={`group relative overflow-hidden rounded-lg ${
                i === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="font-heading text-lg font-semibold text-cream">
                  {img.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
