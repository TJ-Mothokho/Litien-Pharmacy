import { MapPin, Navigation, Phone, MessageCircle, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface LocationProps {
  address: {
    full: string;
    street: string;
    city: string;
    postalCode: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  hours: Array<{
    day: string;
    hours: string;
    open: boolean;
  }>;
  phone: string;
  whatsapp: string;
}

export function Location({ address, coordinates, hours, phone, whatsapp }: LocationProps) {
  const getDirections = () => {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${coordinates.lat},${coordinates.lng}`,
      '_blank'
    );
  };

  const currentDay = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Visit Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conveniently located at Southview Shopping Centre with free parking
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl overflow-hidden shadow-lg"
          >
            <div className="aspect-video bg-muted relative">
              <iframe
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3594.123!2d${coordinates.lng}!3d${coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDMwJzAwLjMiUyAyOMKwMDYnMzMuOCJF!5e0!3m2!1sen!2sza!4v1234567890`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              ></iframe>
            </div>
            <div className="p-6">
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-primary mb-1">Address</h3>
                  <p className="text-muted-foreground">{address.full}</p>
                </div>
              </div>
              <button
                onClick={getDirections}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-secondary text-white rounded-lg hover:bg-blue-400 transition-colors"
              >
                <Navigation className="w-5 h-5" />
                <span className="font-semibold">Get Directions</span>
              </button>
            </div>
          </motion.div>

          {/* Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Hours */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-primary">Operating Hours</h3>
              </div>
              <div className="space-y-2">
                {hours.map((day) => (
                  <div
                    key={day.day}
                    className={`flex justify-between py-2 ${
                      day.day === currentDay ? 'bg-accent rounded-lg px-3 font-semibold' : ''
                    }`}
                  >
                    <span className="text-foreground">{day.day}</span>
                    <span className="text-muted-foreground">{day.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href={`tel:${phone}`}
                className="bg-primary text-white rounded-xl p-6 hover:bg-blue-900 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 duration-300"
              >
                <Phone className="w-8 h-8 mb-3" />
                <div className="font-semibold mb-1">Call Us</div>
                <div className="text-sm text-blue-200">Quick Response</div>
              </a>
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-secondary text-white rounded-xl p-6 hover:bg-blue-400 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 duration-300"
              >
                <MessageCircle className="w-8 h-8 mb-3" />
                <div className="font-semibold mb-1">WhatsApp</div>
                <div className="text-sm text-blue-100">Chat With Us</div>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
