'use client'
import insta from '@/assets/insta.svg'
import fb from '@/assets/fb.svg'
import threads from '@/assets/threads.svg'
import x from '@/assets/x.png'
import yt from '@/assets/yt.svg'
import tiktok from '@/assets/tiktok.svg'


import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {

  return (
    <footer className='bg-[#EAF3EE] font-plusJakarta'>
        <div className='max-w-5xl flex flex-col sm:flex-row py-6 sm:py-12 min-[1600px]:max-w-8xl  justify-between gap-4 sm:gap-12 mx-4 min-[1150px]:mx-auto  '> 
            <div className=''>
                 <p className="text-[#000000] mt-2 sm:mt-4 text-xl font-extrabold leading-relaxed">
            Follow us on social media
          </p>


          <div className='flex gap-3 mt-2'>
        <Link href="https://www.facebook.com/profile.php?id=61554196233662" >
            <Image alt="PanPalz" width={30} src={fb} /> </Link>

                <Link href="https://www.instagram.com/panpalzofficial/" >
                            <Image alt="PanPalz" width={30} src={insta} />  </Link>

                <Link href="https://x.com/PanPalzOfficial" >
                            <Image alt="PanPalz" width={30} src={x} /></Link>

                    <Link href="https://www.youtube.com/@panpalzofficial" >
                            <Image alt="PanPalz" width={30} src={yt} />  </Link>

                    <Link href="https://www.threads.com/@panpalzofficial" >
                            <Image alt="PanPalz" width={30} src={threads} /></Link>

                    <Link href="https://www.tiktok.com/@panpalz.official" >
                            <Image alt="PanPalz" width={30} src={tiktok} /></Link>
          </div>
            </div>


            <div className=''>
                 <p className="text-[#000000] mt-4 text-2xl font-extrabold leading-relaxed">
            Legal
          </p>
          <p className='text-xl sm:text-2xl lg:text-3xl font-normal'>Built with privacy at the core. <br />
Your conversations stay yours.</p>

            <div className='flex gap-4  underline text-sm sm:text-xl'>
                <Link href="https://scj.com">Privacy Policy</Link>
                <Link href="https://scj.com" >Terms & Conditions</Link>
            </div>
            </div>
        </div>

        <div className='border-b border-[#102d1cb2] mb-4 max-w-[98%] mx-4 sm:mx-auto '></div>

        <div className='flex sm:flex-row flex-col justify-between max-w-[98%] mx-4 sm:mx-auto '>
            <p>Powered by Palz all over the world</p>
            <p>PanPalz © 2025. All Rights Reserved.</p>
        </div>
    </footer>
  )
}
