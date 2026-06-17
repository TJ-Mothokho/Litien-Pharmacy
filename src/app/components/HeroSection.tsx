import { Phone, MessageCircle, Star, Award, Users, ParkingCircle, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroSectionProps {
  config: any;
}

export function HeroSection({ config }: HeroSectionProps) {
  const attributeIcons: any = {
    award: Award,
    users: Users,
    'parking-circle': ParkingCircle,
    'map-pin': MapPin
  };

  return (
    <section id="home" className="relative pt-20 md:pt-24 pb-12 md:pb-20 bg-gradient-to-br from-[var(--pharmacy-blue-50)] via-white to-[var(--pharmacy-blue-50)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8">
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--pharmacy-dark-blue)] leading-tight">
                {config.business.tagline}
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                {config.business.description}
              </p>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {config.attributes.map((attr: any, index: number) => {
                const IconComponent = attributeIcons[attr.icon];
                return (
                  <div
                    key={index}
                    className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-3 py-2 rounded-lg shadow-sm border border-[var(--pharmacy-light-blue)]/20"
                  >
                    <IconComponent className="w-4 h-4 md:w-5 md:h-5 text-[var(--pharmacy-light-blue)] flex-shrink-0" />
                    <span className="text-xs md:text-sm text-gray-700 font-medium">{attr.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Google Rating */}
            <div className="flex items-center space-x-4 bg-white/80 backdrop-blur-sm px-4 py-3 rounded-xl shadow-sm border border-[var(--pharmacy-light-blue)]/20 w-fit">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(config.rating.overall)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <div>
                <div className="flex items-baseline space-x-1">
                  <span className="text-2xl font-bold text-[var(--pharmacy-dark-blue)]">
                    {config.rating.overall}
                  </span>
                  <span className="text-sm text-gray-600">/ 5</span>
                </div>
                <p className="text-xs text-gray-600">{config.rating.count} Google Reviews</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button
                onClick={() => window.open(`tel:${config.business.phone}`, '_self')}
                size="lg"
                className="bg-[var(--pharmacy-dark-blue)] hover:bg-[var(--pharmacy-blue-900)] text-white shadow-lg hover:shadow-xl transition-all text-base md:text-lg px-6 md:px-8 py-5 md:py-6"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </Button>
              <Button
                onClick={() => window.open(`https://wa.me/${config.business.whatsapp.replace(/\s+/g, '')}`, '_blank')}
                size="lg"
                className="bg-[var(--pharmacy-light-blue)] hover:bg-blue-500 text-white shadow-lg hover:shadow-xl transition-all text-base md:text-lg px-6 md:px-8 py-5 md:py-6"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Us
              </Button>
            </div>

            {/* Send Prescription CTA */}
            <div className="pt-2">
              <Button
                onClick={() => window.open(`https://wa.me/${config.business.whatsapp.replace(/\s+/g, '')}?text=Hi, I would like to send my prescription`, '_blank')}
                variant="outline"
                size="lg"
                className="border-2 border-[var(--pharmacy-dark-blue)] text-[var(--pharmacy-dark-blue)] hover:bg-[var(--pharmacy-blue-50)] font-semibold text-base md:text-lg px-6 md:px-8 py-5 md:py-6"
              >
                📋 Send Prescription via WhatsApp
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative order-first md:order-last">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1576602976047-174e57a47881?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwaGFybWFjeSUyMGludGVyaW9yJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc4MTY2MzU5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern pharmacy interior with professional pharmacist"
                className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--pharmacy-dark-blue)]/20 to-transparent"></div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl px-4 py-3 border-2 border-[var(--pharmacy-light-blue)]">
              <div className="flex items-center space-x-2">
                <Award className="w-8 h-8 text-[var(--pharmacy-light-blue)]" />
                <div>
                  <p className="text-xs text-gray-600">Certified</p>
                  <p className="text-sm font-bold text-[var(--pharmacy-dark-blue)]">Women-Owned</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}