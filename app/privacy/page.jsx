import img from '@/assets/Screen2_Final.png'
import { ArrowBack, ArrowBackIosNew, ArrowBackIosSharp, ArrowBackIosTwoTone } from '@mui/icons-material';
import Image from 'next/image';
import Link from 'next/link';


export default function Page() {
  return (
    <div className=" font-plusJakarta min-h-screen">
      <div className="container mx-auto p-3 sm:p-6 !pt-24">
        <div className="flex items-center mb-6">
         <Link href="/" className="mr-4 hidden flex items-center justify-center sm:block"><ArrowBackIosNew className='pb-1' fontSize='30'  /> Back</Link>
        </div>

        <div className="max-w-4xl mx-auto flex gap-3 pb-6 justify-center items-center">
          <Image className='hidden sm:block' width={140} alt='panpalz' src={img} />
           <Link href="/" className="mr-4 sm:hidden block">
           <ArrowBackIosTwoTone className='text-[#157347]'/>
           </Link>
          <h1 className="text-4xl xl:text-5xl 2xl:text-6xl font-extrabold">Privacy Policy</h1>
        </div>


        <div className="bg-white xl:pl-[10%] p-3 sm:p-6 rounded-lg ">

          <div className="flex items-start">
            <div>
              <h2 className="sm:text-2xl text-xl font-bold pb-8">PanPalz Privacy Policy</h2>
              <div>
               <h2 className="sm:text-2xl text-xl font-bold pb-1">Effective Date: <span className='font-medium text-[1.4rem]'>01/01/2026 </span></h2>
              <p className="font-normal text-lg sm:text-xl">At PanPalz, your privacy is our priority. This Privacy Policy explains how we collect, use, and protect your information in compliance with applicable privacy laws. It also outlines your rights regarding your personal data and details our commitments to safeguarding your information.</p>
          
              </div>

               <div className='pt-6'>
               <h2 className="sm:text-2xl text-xl font-bold pb-1">Scope of this Privacy Policy</h2>
              <p className="font-normal text-lg sm:text-xl">This Privacy Policy applies to all programs and services offered by PanPalz, including our SMS messaging programs. It is accessible from the initial call-to-action and remains up-to-date with accurate information about program details and functionality.</p>
              </div>

                <div className='pt-6'>
               <h2 className="sm:text-2xl text-xl font-bold pb-1">Information Collection and Use</h2>
              <p className="font-normal text-lg sm:text-xl">When you opt in to our SMS program, we may collect the following information:</p>
               <ul className="list-disc font-normal text-lg sm:text-xl pt-4 pl-[4%]  ">
                <li>Your phone number</li>
                <li>Opt-in and consent preferences</li>
                </ul>
               <p className="font-normal pt-4 text-xl">This information is used solely for the purpose of delivering the services and communications you have requested.</p>
              </div>



               <div className='pt-6'>
               <h2 className="sm:text-2xl text-xl font-bold pb-1">Data Sharing Policy</h2>
              <p className="font-normal text-lg sm:text-xl">We value your trust and are committed to protecting your information. We do not share or sell your personal data, including SMS opt-in data and consent, with any third parties for marketing or other purposes.</p>
              </div>

             <div className='pt-6'>
                        <h2 className="sm:text-2xl text-xl font-bold pb-1">Example Disclosure:</h2>
                        <p className="font-normal text-lg sm:text-xl">“The above excludes text messaging originator opt-in data and consent; this information will not be shared with any third parties.”</p>
            </div>

              <div className='pt-6'>
               <h2 className="sm:text-2xl text-xl font-bold pb-1">Express Consent Requirement</h2>
              <p className="font-normal text-lg sm:text-xl">Participation in our SMS program requires your explicit consent. Your information will only be used to facilitate the services you have agreed to and will not be used for unauthorized purposes.</p>
              </div>

              
              <div className='pt-6'>
               <h2 className="sm:text-2xl text-xl font-bold pb-1">Updates to this Privacy Policy</h2>
              <p className="font-normal text-lg sm:text-xl">We reserve the right to update this Privacy Policy to reflect changes in our practices or applicable laws. Updates will be communicated promptly, and the revised policy will remain easily accessible to all users.</p>
              </div>


                <div className='pt-6'>
               <h2 className="sm:text-2xl text-xl font-bold pb-1">Contact Us</h2>
              <p className="font-normal text-lg sm:text-xl">If you have any questions about this Privacy Policy or our data protection practices, please contact us:</p>
              <p className="font-normal text-lg sm:text-xl pt-6">Email: questions@panpalz.com</p>
              <p className="font-normal text-lg sm:text-xl pt-6">Thank you for trusting PanPalz with your information. We are committed to ensuring your privacy and security.</p>
              </div>
              
          </div>
          </div>
    </div>
      </div>
    </div>
  );
}