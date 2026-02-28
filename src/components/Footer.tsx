import { MapPin, Phone, Mail } from "lucide-react";

const quickLinks = ["About Us", "Admissions", "Academics", "Campus Tour", "Contact"];
const socialLinks = ["Facebook", "Twitter", "Instagram", "LinkedIn"];

const Footer = () => {
  return (
    <footer className="bg-navy-dark pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid gap-12 md:grid-cols-3 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold text-gold mb-4">
              Crestwood Academy
            </h3>
            <p className="text-cream/60 leading-relaxed text-sm">
              A legacy of excellence since 2004. Shaping the leaders,
              thinkers, and innovators of tomorrow.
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
                <span>42 Scholar's Lane, Cambridge, CB2 1TN</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <span>+44 1223 456 789</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <span>info@crestwoodacademy.edu</span>
              </li>
            </ul>

            {/* Map placeholder */}
            <div className="mt-4 h-32 rounded-lg bg-navy-light flex items-center justify-center border border-cream/10">
              <span className="text-xs text-cream/40 uppercase tracking-wider">
                Map Embed
              </span>
            </div>
          </div>
        </div>

        {/* Social + Copyright */}
        <div className="border-t border-cream/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream/40">
            © 2026 Crestwood Academy. All rights reserved.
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
