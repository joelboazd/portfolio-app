'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { faqs } from '@/data/portfolio';
import { Reveal } from './Reveal';

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="no-print section-spacing" aria-labelledby="faq-heading">
      <div className="site-container">
        <Reveal>
          <div className="mb-8 text-center">
            <span className="eyebrow-text inline-block text-accent">Quick Answers</span>
            <h2
              id="faq-heading"
              className="mt-1 text-[clamp(1.7rem,3vw,2.3rem)] font-semibold leading-tight tracking-[-0.02em] text-text-primary"
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mx-auto max-w-3xl space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;

              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-border-brand bg-bg-secondary transition-colors hover:border-accent/55"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-text-primary sm:px-6"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-accent transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="border-t border-border-brand/70 px-5 pt-3 pb-5 sm:px-6"
                    >
                      <p className="mb-0 text-justify text-sm leading-relaxed text-text-secondary sm:text-[0.95rem]">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
