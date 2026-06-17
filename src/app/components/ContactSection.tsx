import { useState } from 'react';
import { Phone, Mail, MessageCircle, Send, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';

interface ContactSectionProps {
  config: any;
}

export function ContactSection({ config }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, this would send to a backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--pharmacy-dark-blue)] mb-4">
            Get In Touch
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700">
            We're here to answer your questions and support your health needs
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-[var(--pharmacy-blue-50)] to-white rounded-2xl p-8 border border-[var(--pharmacy-light-blue)]/30">
              <h3 className="text-xl md:text-2xl font-bold text-[var(--pharmacy-dark-blue)] mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--pharmacy-dark-blue)] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Phone</p>
                    <a
                      href={`tel:${config.business.phone}`}
                      className="text-base md:text-lg font-semibold text-[var(--pharmacy-dark-blue)] hover:text-[var(--pharmacy-light-blue)] transition-colors"
                    >
                      {config.business.phone}
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--pharmacy-light-blue)] flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">WhatsApp</p>
                    <a
                      href={`https://wa.me/${config.business.whatsapp.replace(/\s+/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base md:text-lg font-semibold text-[var(--pharmacy-dark-blue)] hover:text-[var(--pharmacy-light-blue)] transition-colors"
                    >
                      {config.business.whatsapp}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--pharmacy-dark-blue)] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Email</p>
                    <a
                      href={`mailto:${config.business.email}`}
                      className="text-base md:text-lg font-semibold text-[var(--pharmacy-dark-blue)] hover:text-[var(--pharmacy-light-blue)] transition-colors"
                    >
                      {config.business.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Operating Hours Quick View */}
            <div className="bg-gradient-to-br from-[var(--pharmacy-dark-blue)] to-[var(--pharmacy-blue-900)] rounded-2xl p-8 text-white">
              <h3 className="text-xl md:text-2xl font-bold mb-4">Operating Hours</h3>
              <div className="space-y-2">
                <p className="text-base md:text-lg">
                  <span className="font-semibold">Mon - Sat:</span> 9:00 AM – 6:00 PM
                </p>
                <p className="text-base md:text-lg">
                  <span className="font-semibold">Sunday:</span> 9:00 AM – 4:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-[var(--pharmacy-blue-50)] to-white rounded-2xl p-6 md:p-8 border border-[var(--pharmacy-light-blue)]/30">
            <h3 className="text-xl md:text-2xl font-bold text-[var(--pharmacy-dark-blue)] mb-6">
              Send Us a Message
            </h3>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h4 className="text-xl font-bold text-green-600 mb-2">Message Sent!</h4>
                <p className="text-gray-600 text-center">
                  Thank you for contacting us. We'll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full bg-white border-gray-300 focus:border-[var(--pharmacy-light-blue)] focus:ring-[var(--pharmacy-light-blue)]"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className="w-full bg-white border-gray-300 focus:border-[var(--pharmacy-light-blue)] focus:ring-[var(--pharmacy-light-blue)]"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+27 12 345 6789"
                    className="w-full bg-white border-gray-300 focus:border-[var(--pharmacy-light-blue)] focus:ring-[var(--pharmacy-light-blue)]"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                    rows={5}
                    className="w-full bg-white border-gray-300 focus:border-[var(--pharmacy-light-blue)] focus:ring-[var(--pharmacy-light-blue)]"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[var(--pharmacy-dark-blue)] hover:bg-[var(--pharmacy-blue-900)] text-white"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
