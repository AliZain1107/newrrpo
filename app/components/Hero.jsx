'use client';

import Image from 'next/image';
import Link from 'next/link';
import parrotImage from '@/assets/parrots.svg'; 
import siteLogo from '@/assets/site-logo.svg'; 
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
    <section className="relative font-plusJakarta bg-[#fff] py-20 md:py-28">
      <div className="container mx-auto px-6 sm:pl-[18%] flex flex-col-reverse lg:flex-row items-center justify-between gap-10">
        {/* LEFT CONTENT */}
        <div className="max-w-2xl text-start lg:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold text-[#2b0202] leading-tight">
            The Next Era of <br className='sm:hidden block' /> Social <br className='hidden sm:block' />
            <span className="text-[#2B0000]">Starts Smaller</span>
          </h1>

          <p className="text-gray-700 mt-4 text-3xl leading-relaxed">
            Private, authentic and built on trust.<br />
            A social app built for meaning, not metrics.
          </p>

          <p className="text-lg sm:pt-2 pt-24 flex flex-col items-center sm:flex-row sm:gap-2 text-center sm:text-start mt-8 overflow-visible font-semibold">
            <span className="text-gray-800 text-3xl font-extrabold flex flex-col sm:flex-row sm:gap-2"><span>Less Scrolling,</span> <span className='text-3xl font-extrabold'> More talking in… </span></span>
            <span className="bg-gradient-to-r pb-2 from-[#7CB518] via-[#354E0A] to-[#000000a7] bg-clip-text text-transparent font-extrabold overflow-visible text-5xl">{daysLeft} days</span>
          </p> 
        </div>

        {/* RIGHT IMAGE */}
        <div className="absolute right-0 top-[65%] translate-y-[-50%] flex justify-center ">
          <Image
            src={parrotImage}
            alt="Parrots sitting on branch"
            className="w-[180px] md:w-[200px] lg:w-[260px] object-contain"
            priority
          />
        </div>
      </div>

    
      <nav className="absolute top-6 left-0 w-full px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image src={siteLogo} alt="Logo" width={126} height={126} />
         
        </div>

    <div className='flex justify-center items-center gap-2'>

        <ul className="hidden md:flex items-center gap-8 font-medium text-gray-800">
          <li><Link href="#">Home</Link></li>
          <li><Link href="#">Preview</Link></li>
          <li><Link href="#">Media</Link></li>
          <li><Link href="#">Collaboration</Link></li>
        </ul>

        <Link
          href="#"
          className="hidden md:inline-block bg-[#157347] hover:bg-[#11633d] text-white px-5 py-2 rounded-full text-sm font-semibold"
          >
          Be The First To Try It
        </Link>
            </div>
      </nav>
    </section>
  );
}
