
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import {
  Navigation,
  Pagination,
  Autoplay,
  Thumbs,
  FreeMode,
} from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/thumbs';
import 'swiper/css/free-mode';

// images
import img1 from '@/assets/gallery-1.png';
import img2 from '@/assets/gallery-2.png';
import img3 from '@/assets/gallery-3.png';
import img4 from '@/assets/gallery-4.png';

const images = [img1, img2, img3, img4];

export default function MobileSlider() {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className='bg-[#e6f3eb] pt-4'>
     <p className='text-center font-plusJakarta  text-2xl pb-4 font-extrabold'>
          No Feeds. No Ads. No Algorithms
        </p>
    <div id='preview' className="w-full  pt-4 max-w-md px-1 min-[440px]:mx-auto">
     
      {/* Main Swiper */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay, Thumbs]}
        loop={true}
        autoplay={false}
        navigation={false}
        pagination={false}
        spaceBetween={16}
        slidesPerView="auto"
        centeredSlides
        onSlideChange={(swiper) =>
          setActiveIndex(swiper.realIndex) 
        }
        thumbs={{
          swiper:
            thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
        }}
        className="rounded-2xl"
      >
        {images.map((img, i) => (
          <SwiperSlide
          key={i}
          className="w-[90%] flex justify-center"
          >
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-md">
              <Image
                src={img}
                alt={`Slide ${i + 1}`}
                fill
                sizes="(max-width: 768px) 90vw, 800px"
                className="object-cover"
                priority={i === 0}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Thumbnails */}
      <Swiper
        modules={[FreeMode, Thumbs]}
        onSwiper={setThumbsSwiper}
        watchSlidesProgress
        freeMode
        spaceBetween={20}
        centeredSlides
        centeredSlidesBounds
        slidesPerView={4}
        slideToClickedSlide
        className="mt-4 !ml-4 !pl-2 !flex !justify-center !items-center"
        >
        {images.map((img, i) => (
          <SwiperSlide key={i} className="!w-auto py-1 !flex !justify-center !items-center">
            <button
              className={`relative w-14  h-14 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                activeIndex === i
                ? 'border-[#107b49] scale-110'
                  : 'border-transparent opacity-60'
              }`}
            >
              <div className="relative w-full h-full">
                <Image
                  src={img}
                  alt={`Thumb ${i + 1}`}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
</div>
  );
}
