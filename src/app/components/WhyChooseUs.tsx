import { 
  Award, 
  MapPin, 
  Clock, 
  CreditCard, 
  Heart, 
  ParkingCircle 
} from 'lucide-react';
import { motion } from 'motion/react';

interface WhyChooseUsItem {
  icon: string;
  title: string;
  description: string;
}

interface WhyChooseUsProps {
  items: WhyChooseUsItem[];
}

const iconMap: Record<string, any> = {
  Award,
  MapPin,
  Clock,
  CreditCard,
  Heart,
  ParkingCircle,
};

export function WhyChooseUs({ items }: WhyChooseUsProps) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Why Choose Litien Pharmacy?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're more than just a pharmacy – we're your trusted healthcare partner
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => {
            const IconComponent = iconMap[item.icon] || Heart;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-2xl mb-4">
                  <IconComponent className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
