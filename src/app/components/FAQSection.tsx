import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

interface FAQSectionProps {
  config: any;
}

export function FAQSection({ config }: FAQSectionProps) {
  return (
    <section id="faq" className="py-16 md:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--pharmacy-dark-blue)] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700">
            Find answers to common questions about our services
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {config.faqs.map((faq: any) => (
            <AccordionItem
              key={faq.id}
              value={`item-${faq.id}`}
              className="bg-[var(--pharmacy-blue-50)] rounded-xl px-6 border border-[var(--pharmacy-light-blue)]/30 overflow-hidden"
            >
              <AccordionTrigger className="text-left text-base md:text-lg font-semibold text-[var(--pharmacy-dark-blue)] hover:text-[var(--pharmacy-light-blue)] py-5 hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm md:text-base text-gray-700 pb-5 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* CTA */}
        <div className="mt-12 text-center bg-gradient-to-r from-[var(--pharmacy-blue-50)] to-[var(--pharmacy-blue-100)] rounded-2xl p-8 border border-[var(--pharmacy-light-blue)]/30">
          <p className="text-base md:text-lg text-gray-700 mb-4">
            Still have questions? We're here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={`tel:${config.business.phone}`}
              className="inline-flex items-center justify-center px-6 py-3 bg-[var(--pharmacy-dark-blue)] text-white rounded-lg hover:bg-[var(--pharmacy-blue-900)] transition-colors font-medium"
            >
              📞 {config.business.phone}
            </a>
            <a
              href={`https://wa.me/${config.business.whatsapp.replace(/\s+/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 bg-[var(--pharmacy-light-blue)] text-white rounded-lg hover:bg-blue-500 transition-colors font-medium"
            >
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
