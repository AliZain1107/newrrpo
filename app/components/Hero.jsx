'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import parrotImage from '@/assets/parrots.svg';
import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [daysLeft, setDaysLeft] = useState(0);

  useEffect(() => {
    const targetDate = new Date('2026-01-01');
    const today = new Date();
    const diffTime = targetDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    setDaysLeft(diffDays);
  }, []);

  return (
    <section
      id="home"
      className="relative font-plusJakarta bg-[#fff] py-20 pt-28 md:py-28 overflow-hidden"
    >
      <div className="container mx-auto px-6 xl:pl-[18%] flex flex-col-reverse lg:flex-row items-center justify-between gap-10">
        
        {/* LEFT CONTENT */}
        <motion.div
          className="max-w-2xl text-start lg:text-left"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <motion.h1
            className="text-4xl md:text-6xl font-extrabold text-[#05120f] leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            viewport={{ once: true }}
          >
            The Next Era of <br className="sm:hidden block" /> Social{' '}
            <br className="hidden sm:block" />
            <span className="text-[#2B0000]">Starts Smaller</span>
          </motion.h1>

          <motion.p
            className="text-gray-900 mt-4 text-2xl font-bold leading-snug max-w-[84%]"

            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            viewport={{ once: true }}
          >
            Private, authentic and built on trust.
            <br />
            A social app built for meaning, not metrics.
          </motion.p>

          <motion.p
            className="text-lg sm:pt-2 pt-24 flex flex-col items-center sm:flex-row sm:gap-2 text-center sm:text-start mt-8 overflow-visible font-semibold"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="text-gray-800 text-2xl font-extrabold flex flex-col sm:flex-row sm:gap-2">
              <span>Less Scrolling,</span>{' '}
              <span >
                More talking in…
              </span>
            </span>
            <span
              id="preview"
              className="bg-gradient-to-r py-2 from-[#7CB518] via-[#354E0A] to-[#000000a7] bg-clip-text text-transparent font-extrabold overflow-visible text-5xl"
            >
              {daysLeft} days
            </span>
          </motion.p>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          className="absolute right-0 top-[62%] sm:top-[60%] translate-y-[-50%] flex justify-center"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          animate={{
            y: [0, -8, 0,-8,0], 
          }}
          transition={{
            repeat: false,
            duration: 4,
            ease: 'easeInOut',
          }}
        >
          <Image
            src={parrotImage}
            alt="Parrots sitting on branch"
            className="w-[180px] md:w-[200px] lg:w-[260px] object-contain"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}
