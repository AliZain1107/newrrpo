'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { IconButton } from '@mui/material';
import { ArrowBack, ArrowBackIos, ArrowBackIosRounded, ArrowBackTwoTone, ArrowForwardIos, ArrowForwardIosRounded } from '@mui/icons-material';
import { motion } from 'framer-motion'; // 👈 Added

import img1 from '@/assets/gallery-1.png';
import img2 from '@/assets/gallery-2.png';
import img3 from '@/assets/gallery-3.png';
import img4 from '@/assets/gallery-4.png';

import MobileSlider from './MobileCarousel';

const images = [img1, img2, img3, img4];

export default function ImageSlider() {
  const [current, setCurrent] = useState(1);
  const [transitioning, setTransitioning] = useState(true);
  const [isClickable, setIsClickable] = useState(true);

  const extendedImages = [images[images.length - 1], ...images, images[0]];
  const transitionDuration = 700;

  const nextSlide = () => {
    if (!isClickable) return;
    setIsClickable(false);
    setCurrent((prev) => prev + 1);
  };

  const prevSlide = () => {
    if (!isClickable) return;
    setIsClickable(false);
    setCurrent((prev) => prev - 1);
  };

  useEffect(() => {
    let timer;

    if (current === extendedImages.length - 1) {
      timer = setTimeout(() => {
        setTransitioning(false);
        setCurrent(1);
      }, transitionDuration);
    } else if (current === 0) {
      timer = setTimeout(() => {
        setTransitioning(false);
        setCurrent(extendedImages.length - 2);
      }, transitionDuration);
    } else {
      setTransitioning(true);
    }

    const clickEnableTimer = setTimeout(() => {
      setIsClickable(true);
    }, transitionDuration);

    return () => {
      clearTimeout(timer);
      clearTimeout(clickEnableTimer);
    };
  }, [current, extendedImages.length]);

  return (
    <>
      {/* DESKTOP SLIDER */}
      <motion.div
        className="hidden sm:block font-plusJakarta relative w-full overflow-hidden pt-5 px-[12%] xl:px-[15%] py-10 bg-[#e6f3eb]"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.8, ease: 'easeOut' }}
        viewport={{ once: true }}
      >

        <p className='text-center text-4xl pb-4 font-extrabold'>
          No Feeds. No Ads. No Algorithms
        </p>
        {/* Slides */}
        <div
          className="flex transition-transform ease-in-out"
          style={{
            transform: `translateX(-${current * 100}%)`,
            transitionDuration: transitioning ? `${transitionDuration}ms` : '0ms',
          }}
        >
          {extendedImages.map((src, i) => (
            <motion.div
              key={i}
              className="w-[80%] mx-[10%] flex-shrink-0 flex justify-center items-center"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.6 }}
            >
              <div className="max-w-4xl w-full flex items-center justify-center">
                <Image
                  src={src}
                  alt={`Slide ${i}`}
                  className="rounded-2xl shadow-md object-contain"
                  width={800}
                  height={400}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Arrows */}
        <div className="absolute inset-0 flex items-center justify-between px-[12%]">
          <motion.div className='w-8 h-8 rounded-full bg-[#157347]' whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <IconButton
              onClick={prevSlide}
              disabled={!isClickable}
              color='white'
              className={`w-8 h-8 rounded-full transition ${
                !isClickable ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <ArrowBackIosRounded  className=' text-[#ffffff] text-lg' />
            </IconButton>
          </motion.div>

          <motion.div  className='w-8 h-8 flex justify-center items-center rounded-full bg-[#157347]' whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <IconButton
              onClick={nextSlide}
              disabled={!isClickable}
              className={` transition ${
                !isClickable ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
               <ArrowForwardIosRounded className=' text-[#ffffff] text-lg' />
            </IconButton>
          </motion.div>
        </div>
      </motion.div>

      {/* MOBILE SLIDER */}
      <div className="sm:hidden block">
        <MobileSlider />
      </div>
    </>
  );
}

