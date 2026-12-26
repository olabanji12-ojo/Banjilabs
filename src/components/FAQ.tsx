import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { Reveal } from './Motion';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'who-can-participate',
    question: 'Who can participate in the training?',
    answer:
      'The programme is designed for junior and senior secondary school students (JSS and SS).',
  },
  {
    id: 'device-requirement',
    question: 'Does my child need a laptop or smartphone?',
    answer:
      'No. Students can follow the instructor-led practical demonstrations without owning a personal device.',
  },
  {
    id: 'previous-knowledge',
    question: 'Is previous knowledge of AI required?',
    answer:
      'No. The programme is beginner-friendly and introduces students to artificial intelligence from the basics.',
  },
  {
    id: 'training-duration',
    question: 'How long is the training?',
    answer:
      'There is a free introductory session, followed by a separate two-day paid practical training programme.',
  },
  {
    id: 'training-cost',
    question: 'How much does the training cost?',
    answer:
      'The training costs ₦2,000 per student for both days. The first 10 registered students per participating school are eligible for the ₦1,500 introductory offer.',
  },
  {
    id: 'how-to-register',
    question: 'How do I register my child?',
    answer:
      'Contact Banji Labs for registration details, training dates and payment arrangements for your school.',
  },
];

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <h2
              id="faq-heading"
              className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-medium tracking-[-0.025em] text-ink"
            >
              Frequently asked questions.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="border-t border-ink/10">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const buttonId = `faq-button-${item.id}`;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div key={item.id} className="border-b border-ink/10">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:py-6"
                      >
                        <span className="font-display text-lg leading-snug font-medium tracking-[-0.015em] text-ink sm:text-[1.1875rem]">
                          {item.question}
                        </span>

                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors">
                          {isOpen ? (
                            <Minus className="h-5 w-5 text-brand" aria-hidden="true" />
                          ) : (
                            <Plus className="h-5 w-5" aria-hidden="true" />
                          )}
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[60ch] pb-6 pr-10 font-sans text-base leading-[1.7] text-ink-muted">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
