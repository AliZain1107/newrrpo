
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { IconButton } from '@mui/material';
import { ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';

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
    <div className="hidden sm:block relative w-full overflow-hidden py-10 bg-[#e6f3eb]">
      {/* Slides */}
      <div
        className="flex transition-transform ease-in-out"
        style={{
            transform: `translateX(-${current * 100}%)`,
            transitionDuration: transitioning ? `${transitionDuration}ms` : '0ms',
        }}
      >
        {extendedImages.map((src, i) => (
            <div
            key={i}
            className="w-[80%] mx-[10%] flex-shrink-0 flex justify-center items-center"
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
          </div>
        ))}
      </div>

      {/* Arrows */}
      <div className="absolute inset-0 flex items-center justify-between px-6">
        <IconButton
          onClick={prevSlide}
          disabled={!isClickable}
          className={`bg-white/70 hover:bg-white transition ${
              !isClickable ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            >
          <ArrowBackIos className="text-green-700" />
        </IconButton>

        <IconButton
          onClick={nextSlide}
          disabled={!isClickable}
          className={`bg-white/70 hover:bg-white transition ${
            !isClickable ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        >
          <ArrowForwardIos className="text-green-700" />
        </IconButton>
      </div>

      
    </div>

    <div className='sm:hidden block'>
        <MobileSlider />
    </div>
    </>
  );
}
