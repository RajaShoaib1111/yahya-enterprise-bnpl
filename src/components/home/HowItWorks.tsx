'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const steps = [
    {
      number: 1,
      title: 'Browse & Select',
      description: 'Choose any product from our catalog',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
    },
    {
      number: 2,
      title: 'Pick Your Plan',
      description: 'Select your preferred payment duration (3, 6, 9, 12 months)',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      number: 3,
      title: 'Easy Checkout',
      description: 'Provide your details and confirm order (Cash on Delivery)',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      number: 4,
      title: 'Enjoy Your Purchase',
      description: 'Receive your product and pay at your convenience',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-[#e0f2fe] to-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--navy)] mb-4">
            How It Works
          </h2>
          <p className="text-lg text-[var(--charcoal)] max-w-2xl mx-auto">
            Get started with our simple 4-step process
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Animated connection line */}
          <motion.div
            className="hidden lg:block absolute h-0.5 bg-gradient-to-r from-[var(--green-light)] via-[var(--green-dark)] to-[var(--green-light)]"
            style={{ top: '5rem', left: '12%', right: '12%', originX: 0 }}
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
          />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
            >
              <motion.div
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 h-full flex flex-col items-center text-center"
                whileHover={{
                  y: -8,
                  boxShadow: '0 20px 40px -8px rgba(2, 132, 199, 0.22)',
                  borderColor: 'var(--green-light)',
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div className="relative mb-4">
                  <motion.div
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--green-light)] to-[var(--green-dark)] flex items-center justify-center text-white shadow-lg z-10 relative"
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    {step.icon}
                  </motion.div>
                  <motion.div
                    className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[var(--gold)] flex items-center justify-center text-white font-bold text-sm shadow-md"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={isInView ? { scale: 1, rotate: 0 } : {}}
                    transition={{ type: 'spring', delay: index * 0.15 + 0.65 }}
                  >
                    {step.number}
                  </motion.div>
                </div>

                <h3 className="text-xl font-bold text-[var(--navy)] mb-2">{step.title}</h3>
                <p className="text-[var(--charcoal)] flex-grow">{step.description}</p>
              </motion.div>

              {index < steps.length - 1 && (
                <div className="lg:hidden flex justify-center my-4">
                  <motion.svg
                    className="w-6 h-6 text-[var(--green-dark)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </motion.svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
