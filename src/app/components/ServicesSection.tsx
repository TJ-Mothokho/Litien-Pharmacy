import { Smartphone, Pill, HeartPulse, ShieldCheck, Plane, Stethoscope, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';

interface ServicesSectionProps {
  config: any;
}

export function ServicesSection({ config }: ServicesSectionProps) {
  const serviceIcons: any = {
    smartphone: Smartphone,
    pill: Pill,
    'heart-pulse': HeartPulse,
    'shield-check': ShieldCheck,
    plane: Plane,
    stethoscope: Stethoscope
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--pharmacy-dark-blue)] mb-4">
            Our Professional Services
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700">
            Comprehensive pharmaceutical care tailored to your health needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {config.services.map((service: any, index: number) => {
            const IconComponent = serviceIcons[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-white rounded-2xl p-6 md:p-8 border border-gray-200 hover:border-[var(--pharmacy-light-blue)] hover:shadow-xl transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-[var(--pharmacy-blue-50)] flex items-center justify-center mb-5 group-hover:bg-[var(--pharmacy-light-blue)] transition-colors">
                  <IconComponent className="w-7 h-7 md:w-8 md:h-8 text-[var(--pharmacy-dark-blue)] group-hover:text-white transition-colors" />
                </div>

                {/* Content */}
                <h3 className="text-lg md:text-xl font-bold text-[var(--pharmacy-dark-blue)] mb-3">
                  {service.title}
                </h3>
                <p className="text-sm md:text-base text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-2 mb-5">
                  {service.highlights.map((highlight: string, idx: number) => (
                    <li key={idx} className="flex items-center text-xs md:text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--pharmacy-light-blue)] mr-2"></span>
                      {highlight}
                    </li>
                  ))}
                </ul>

                {/* Learn More */}
                <Button
                  variant="ghost"
                  className="text-[var(--pharmacy-dark-blue)] hover:text-[var(--pharmacy-light-blue)] p-0 h-auto group-hover:translate-x-1 transition-transform"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>

                {/* Decorative Element */}
                <div className="absolute top-4 right-4 w-20 h-20 bg-[var(--pharmacy-blue-50)] rounded-full -z-10 opacity-0 group-hover:opacity-100 transition-opacity blur-2xl"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
