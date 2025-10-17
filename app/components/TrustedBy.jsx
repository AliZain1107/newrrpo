'use client'
import Image from 'next/image'
import img1 from '@/assets/tb-logo1.png'
import img2 from '@/assets/tb-logo2.png'
import img3 from '@/assets/tb-logo3.png'
import img4 from '@/assets/tb-logo4.png'

export default function TrustedBy() {
  return (
    <div>
      <h3 className="text-[#2B0000] text-center container mx-auto font-plusJakarta font-extrabold text-4xl md:text-5xl xl:text-6xl">
          Trusted by Ethical Innovators
        </h3>

        <div className='flex gap-4 md:gap-8 xl:gap-12 py-6 container mx-auto items-center justify-center'>
            <div>
                <Image alt='abs' width={120} src={img1} />
            </div>
            <div>
                <Image alt='abs' width={50} src={img2} />
            </div>
            <div>
                <Image alt='abs' width={60} src={img3} />
            </div>
            <div>
                <Image alt='abs' width={100} src={img4} />
            </div>
        </div>
    </div>
  )
}

