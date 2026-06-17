import { GraduationCap, MapPin, Zap, CreditCard, Heart, ParkingCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface WhyChooseUsSectionProps {
  config: any;
}

export function WhyChooseUsSection({ config }: WhyChooseUsSectionProps) {
  const icons: any = {
    'graduation-cap': GraduationCap,
    'map-pin': MapPin,
    zap: Zap,
    'credit-card': CreditCard,
    heart: Heart,
    'parking-circle': ParkingCircle
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-[var(--pharmacy-blue-50)] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--pharmacy-dark-blue)] mb-4">
            Why Choose Litien Pharmacy
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700">
            Your health and wellbeing are our top priorities
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {config.whyChooseUs.map((item: any, index: number) => {
            const IconComponent = icons[item.icon];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  {/* Icon */}
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-[var(--pharmacy-light-blue)] to-[var(--pharmacy-dark-blue)] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <IconComponent className="w-8 h-8 md:w-10 md:h-10 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg md:text-xl font-bold text-[var(--pharmacy-dark-blue)]">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
