import { Pill, Phone, Mail, MapPin, Facebook, Instagram, Twitter, ExternalLink } from 'lucide-react';

interface FooterProps {
  businessName: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  hours: Array<{ day: string; hours: string }>;
  socials: Array<{ platform: string; url: string; icon: string }>;
}

const socialIconMap: Record<string, any> = {
  Facebook,
  Instagram,
  Twitter,
};

export function Footer({ businessName, description, phone, email, address, hours, socials }: FooterProps) {
  const weekdayHours = hours.find((h) => h.day === 'Monday');
  const sundayHours = hours.find((h) => h.day === 'Sunday');

  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-white rounded-lg p-2">
                <Pill className="w-6 h-6 text-primary" />
              </div>
              <div className="font-bold text-xl">{businessName}</div>
            </div>
            <p className="text-blue-200 mb-4 leading-relaxed">{description}</p>
            <div className="flex items-center gap-3">
              {socials.map((social) => {
                const IconComponent = socialIconMap[social.icon] || Facebook;
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors"
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'Services', 'Reviews', 'FAQ', 'Contact'].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => {
                      const element = document.getElementById(link.toLowerCase());
                      if (element) {
                        const offset = 80;
                        const elementPosition = element.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - offset;
                        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                      }
                    }}
                    className="text-blue-200 hover:text-white transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <a href={`tel:${phone}`} className="text-blue-200 hover:text-white transition-colors">
                  {phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <a href={`mailto:${email}`} className="text-blue-200 hover:text-white transition-colors break-all">
                  {email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-blue-200">{address}</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Opening Hours</h3>
            <ul className="space-y-3 text-blue-200">
              <li>
                <div className="font-medium text-white">Monday - Saturday</div>
                <div>{weekdayHours?.hours}</div>
              </li>
              <li>
                <div className="font-medium text-white">Sunday</div>
                <div>{sundayHours?.hours}</div>
              </li>
            </ul>
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-secondary rounded-lg hover:bg-blue-400 transition-colors text-sm font-semibold"
            >
              View on Google Maps
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-blue-200 text-sm">
            <p>© {new Date().getFullYear()} {businessName}. All rights reserved.</p>
            <p>Women-Owned Business • Serving Soshanguve with Care</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
