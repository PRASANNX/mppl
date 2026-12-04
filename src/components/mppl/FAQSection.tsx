'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'Who can participate in MPPL?',
    answer:
      'MPPL is open for everyone aged 10 to 60 years — from complete beginners to professional players. All skill levels are welcome.',
  },
  {
    question: 'Where were the qualifying rounds held?',
    answer:
      'The 2026 qualifying legs were played in Indore (Legs 1 & 4), Bhopal (Leg 2) and Gwalior (Leg 3). All four legs have concluded.',
  },
  {
    question: 'How does the player auction work?',
    answer:
      'The 2027 auction takes the 128 qualified players and drafts them into 8 franchise squads — 16 players per squad — through a live bidding process where franchises bid with real money + virtual money.',
  },
  {
    question: 'When is the 2027 player auction?',
    answer:
      'The auction follows the completion of the 2026 qualifying legs. Date, venue and the franchise purse breakdown will be announced on our official channels.',
  },
  {
    question: 'What is the total prize pool?',
    answer:
      'The total prize pool for the MPPL season is ₹18 Lac+, including ₹10 Lakhs franchise prize money.',
  },
  {
    question: 'What happens after the auction?',
    answer:
      'Once squads are locked, the 8 franchises move into the MPPL Championship season. Leg results and auction updates are published on this site.',
  },
  {
    question: 'How many categories are there?',
    answer:
      'MPPL features 15+ categories covering different age groups, skill levels, and formats to ensure everyone has a competitive bracket. Please note: Whichever category does not receive any registrations will be closed.',
  },
  {
    question: 'Can I play in more than one category?',
    answer:
      'Yes, a player can register in up to 3 categories — but no more than three. For each category you wish to play in, you must fill out a separate registration form and pay the entry fee individually. For example, if you want to play in Men\'s Singles, Men\'s Doubles, and Mixed Doubles, you need to register and pay separately for each.',
  },
  {
    question: 'Do I need to pay separately if I register for multiple categories?',
    answer:
      'Yes. Each category requires its own registration form and its own entry fee payment. There are no bundle discounts — each category is treated as a separate entry.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-deep-court w-full py-24 px-6 lg:px-16 pattern-arcs-bl">
      <div className="max-w-3xl mx-auto pattern-content">
        {/* Section label */}
        <span className="section-label">FAQ</span>

        <h2 className="font-bebas text-net-white text-[clamp(40px,6vw,72px)] leading-none mb-12">
          GOT QUESTIONS?
        </h2>

        {/* Accordion */}
        <div>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={index} className="border-b border-white/10">
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex justify-between items-center py-5 text-left group cursor-pointer"
                >
                  <span
                    className={`font-montserrat font-bold text-base sm:text-lg transition-colors duration-300 ${
                      isOpen ? 'text-neon-green' : 'text-net-white'
                    }`}
                  >
                    {faq.question}
                  </span>

                  {/* Chevron */}
                  <svg
                    className={`w-5 h-5 flex-shrink-0 ml-4 transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-180 text-neon-green'
                        : 'rotate-0 text-net-white/50'
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* Answer panel */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="font-dm-sans text-net-white/70 pb-5 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
