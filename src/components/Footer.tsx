import { MapPin, Phone, Mail } from "lucide-react";

const quickLinks = [
  "About Us",
  "Admissions",
  "Academics",
  "Campus Tour",
  "Contact",
];
const socialLinks = ["Facebook", "Twitter", "Instagram", "LinkedIn"];

const Footer = () => {
  return (
    <footer className="bg-navy-dark pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid gap-12 md:grid-cols-3 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold text-gold mb-4">
              Aditya Sumanjaya
            </h3>
            <p className="text-cream/60 leading-relaxed text-sm">
              Ini Adalah Sebuah Tugas atau projek yang di berikan kepada saya
              Dalam rangka kunjungan ke gedung alaya.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-cream mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-cream/60 hover:text-gold transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Map */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-cream mb-4">
              Visit Us
            </h4>
            <ul className="space-y-3 text-sm text-cream/60">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-gold" />
                <span>Jl. Mulawarman, Lumintang, Denpasar, Bali (80111)</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <span>0881038202105</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <span>r10885053@gmail.com</span>
              </li>
            </ul>

            {/* Map placeholder */}
            <div className="mt-4 h-40 rounded-lg overflow-hidden border border-cream/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.571338753218!2d115.20962842555552!3d-8.637084391409434!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd23f2289afc625%3A0xc86379ba09c7dd2a!2sDharma%20Negara%20Alaya%20(DNA%20Art%20%26%20Creative%20Hub%20Denpasar)!5e0!3m2!1sid!2sid!4v1772417947330!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Social + Copyright */}
        <div className="border-t border-cream/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream/40">
            © 2026 Aditya Sumanjaya. Lisensi Pembuat Website.
          </p>
          <div className="flex gap-6">
            {socialLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs text-cream/40 hover:text-gold transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
