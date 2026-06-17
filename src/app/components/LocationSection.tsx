import { MapPin, Navigation, Phone, MessageCircle, Clock } from 'lucide-react';
import { Button } from './ui/button';

interface LocationSectionProps {
  config: any;
}

export function LocationSection({ config }: LocationSectionProps) {
  const { address } = config.business;
  const fullAddress = `${address.street}, ${address.address2}, ${address.city}, ${address.postalCode}`;

  return (
    <section id="location" className="py-16 md:py-24 bg-gradient-to-br from-[var(--pharmacy-blue-50)] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--pharmacy-dark-blue)] mb-4">
            Visit Us Today
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700">
            Conveniently located in Southview Shopping Centre
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          {/* Map */}
          <div className="order-2 lg:order-1">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 h-full min-h-[400px]">
              <iframe
                src={config.business.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Litien Pharmacy Location"
              ></iframe>
            </div>
          </div>

          {/* Info Card */}
          <div className="order-1 lg:order-2 space-y-6">
            {/* Address Card */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-gray-200">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-[var(--pharmacy-light-blue)] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg md:text-xl font-bold text-[var(--pharmacy-dark-blue)] mb-2">
                    Our Location
                  </h3>
                  <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                    {fullAddress}
                  </p>
                  <Button
                    onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`, '_blank')}
                    className="bg-[var(--pharmacy-dark-blue)] hover:bg-[var(--pharmacy-blue-900)] text-white"
                  >
                    <Navigation className="w-4 h-4 mr-2" />
                    Get Directions
                  </Button>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-gray-200">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-[var(--pharmacy-light-blue)] flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-[var(--pharmacy-dark-blue)] mb-2">
                    Operating Hours
                  </h3>
                  <p className="text-sm text-gray-600">We're here when you need us</p>
                </div>
              </div>

              <div className="space-y-3">
                {config.hours.map((item: any, index: number) => (
                  <div
                    key={index}
                    className="flex justify-between items-center pb-3 border-b border-gray-200 last:border-0"
                  >
                    <span className="text-sm md:text-base font-medium text-gray-700">
                      {item.day}
                    </span>
                    <span className={`text-sm md:text-base font-semibold ${
                      item.isOpen ? 'text-[var(--pharmacy-dark-blue)]' : 'text-red-600'
                    }`}>
                      {item.isOpen ? item.hours : 'Closed'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Contact */}
            <div className="bg-gradient-to-br from-[var(--pharmacy-dark-blue)] to-[var(--pharmacy-blue-900)] rounded-2xl p-6 md:p-8 shadow-xl">
              <h3 className="text-lg md:text-xl font-bold text-white mb-4">
                Quick Contact
              </h3>
              <div className="space-y-3">
                <Button
                  onClick={() => window.open(`tel:${config.business.phone}`, '_self')}
                  size="lg"
                  className="w-full bg-white text-[var(--pharmacy-dark-blue)] hover:bg-blue-50"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  {config.business.phone}
                </Button>
                <Button
                  onClick={() => window.open(`https://wa.me/${config.business.whatsapp.replace(/\s+/g, '')}`, '_blank')}
                  size="lg"
                  className="w-full bg-[var(--pharmacy-light-blue)] hover:bg-blue-500 text-white"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Message on WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
