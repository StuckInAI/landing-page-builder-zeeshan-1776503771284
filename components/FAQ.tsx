'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'How does the free plan work?',
    answer: 'The Starter plan is completely free, forever. No credit card required. You get 3 projects, 100 deployments per month, and 1 GB of storage. Upgrade anytime as your needs grow.',
  },
  {
    question: 'Can I migrate from another platform?',
    answer: 'Absolutely. We support one-click migration from Vercel, Heroku, Render, and Railway. Our migration tool automatically imports your environment variables, custom domains, and deployment settings.',
  },
  {
    question: 'What frameworks does Nexus support?',
    answer: 'Nexus supports all major frameworks including Next.js, Nuxt, SvelteKit, Remix, Astro, Django, Rails, Laravel, and more. If it can be containerized, we can deploy it.',
  },
  {
    question: 'How does autoscaling work?',
    answer: 'Our autoscaler monitors your application in real-time and automatically provisions or removes instances based on traffic. You define min/max instance counts and scaling thresholds — we handle the rest.',
  },
  {
    question: 'Is there a long-term contract for Enterprise?',
    answer: 'No. Enterprise plans are month-to-month by default. Annual commitments are available at a discount if you prefer them, but we never lock you in.',
  },
  {
    question: 'What regions are available?',
    answer: 'We have edge nodes in 28 regions across North America, Europe, Asia-Pacific, and South America. Your app is automatically distributed to the regions closest to your users.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-sky-400 uppercase tracking-widest mb-3">FAQ</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Frequently asked questions
          </h2>
          <p className="text-gray-400 text-lg">
            Can't find the answer you're looking for?{' '}
            <a href="#" className="text-sky-400 hover:text-sky-300 underline underline-offset-2">
              Chat with our team
            </a>.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-gray-900/60 overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-white font-medium">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-gray-400 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
