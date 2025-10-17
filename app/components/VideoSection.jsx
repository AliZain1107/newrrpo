

'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PlayCircleFilled, PlayCircleFilledRounded, PlayCircleFilledWhite } from '@mui/icons-material';
import Link from 'next/link';

export default function VideoSection() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section id='media' className="w-full font-plusJakarta py-4 pt-6 sm:py-20 bg-white flex flex-col items-center text-center">
      {/* Title */}
      <h2 className="text-[#020201] font-extrabold text-lg mb-6">
        Social Media without the Strings
      </h2>

      <div className="relative w-[90%] flex justify-center items-center md:w-[620px] z-[10] mx-auto max-w-[90vw]">
        {/* Background box */}
        <div className="absolute top-[50%] translate-y-[-50%] left-[50%] translate-[-50%] w-full h-full bg-[#247043] rounded-lg z-[-1]"></div>

        {/* Main video placeholder */}
        <div className="bg-[#5a5555] w-[90%] h-[90%] rounded-lg aspect-video flex items-center justify-center relative shadow-lg mt-[-12px] mb-[12px]">
          <button
            onClick={() => setShowVideo(true)}
            className=" rounded-full cursor-pointer w-14 h-14 flex items-center justify-center hover:scale-110 transition"
            aria-label="Play Video"
          >
            <PlayCircleFilledRounded className='!fill-[white]'  style={{fontSize:60}}  />
          </button>
        </div>
      </div>

      <Link href="/signup" className="mt-8 bg-[#1a7d48] hover:bg-[#16683c] text-white px-6 py-2 rounded-full text-sm font-medium transition">
       Reserve Your Handle
      </Link>

      <div className="mt-10">
        <h3 className="text-[#2B0000] font-extrabold text-4xl md:text-6xl xl:text-7xl">
          Launching Worldwide
        </h3>
        <span className="pt-2 inline-block bg-gradient-to-r from-[#7CB518] via-[#354E0A] to-[#000000a7] bg-clip-text text-transparent font-extrabold overflow-visible text-5xl">
          01.01.26
        </span>
      </div>

      {/* Popup Video */}
      {showVideo && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="relative w-[90%] max-w-[800px] aspect-video">
            <iframe
              className="w-full h-full rounded-lg"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Video"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>
            <button
              onClick={() => setShowVideo(false)}
              className="absolute -top-6 -right-6 bg-white text-black w-10 h-10 rounded-full font-bold"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
