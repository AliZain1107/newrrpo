'use client'
import Image from 'next/image'
import img1 from '@/assets/tb-logo1.png'
import img2 from '@/assets/tb-logo2.png'
import img3 from '@/assets/tb-logo3.png'
import img4 from '@/assets/tb-logo4.png'

export default function TrustedBy() {
  return (
    <div id='collaboration'>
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
                <Image alt='abs' width={80} src={img3} />
            </div>
            {/* <div>
                <Image alt='abs' width={100} src={img4} />
            </div> */}
        </div>
    </div>
  )
}





// 'use client'
// import Image from 'next/image'
// import { Swiper, SwiperSlide } from 'swiper/react'
// import { Autoplay, Grid } from 'swiper/modules'
// import 'swiper/css'
// import 'swiper/css/grid'

// import img1 from '@/assets/tb-logo1.png'
// import img2 from '@/assets/tb-logo2.png'
// import img3 from '@/assets/tb-logo3.png'
// import img4 from '@/assets/tb-logo4.png'

// const logos = [img1, img2, img3, img4, img1, img2, img3, img4] // repeat for looping

// export default function TrustedBy() {
//   return (
//     <div id="collaboration" className="py-10">
//       <h3 className="text-[#2B0000] text-center font-plusJakarta font-extrabold text-4xl md:text-5xl xl:text-6xl">
//         Trusted by Ethical Innovators
//       </h3>

//       <div className="container max-w-[600px] mx-auto py-8">
//         <Swiper
//           modules={[Autoplay, Grid]}
//           autoplay={{ delay: 2000, disableOnInteraction: false }}
//           loop={true}
//           spaceBetween={20}
//           breakpoints={{
//             0: {
//               slidesPerView: 4,
//               grid: {
//                 rows: 1,
//                 fill: 'row',
//               },
//             },
//             768: {
//               slidesPerView: 4,
//               grid: {
//                 rows: 1,
//               },
//             },
//           }}
//           className="!pb-8 !items-center"
//         >
//           {logos.map((logo, i) => (
//             <SwiperSlide key={i} className="flex justify-center items-center">
//               <Image
//                 src={logo}
//                 alt={`logo-${i}`}
//                 className="object-contain"
//                 width={60}
//                 height={100}
//               />
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
//     </div>
//   )
// }
