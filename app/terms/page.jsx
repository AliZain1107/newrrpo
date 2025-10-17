import img from '@/assets/Screen4_Final.png'
import { ArrowBack, ArrowBackIosNew, ArrowBackIosSharp, ArrowBackIosTwoTone } from '@mui/icons-material';
import Image from 'next/image';
import Link from 'next/link';


export default function Page() {
  return (
    <div className=" font-plusJakarta min-h-screen">
      <div className="container mx-auto p-6 pt-20">
        <div className="flex items-center mb-6">
          <Link href="/" className="mr-4 hidden flex items-center justify-center sm:block"><ArrowBackIosNew className='pb-1' fontSize='30'  /> Back</Link>
        </div>

        <div className="max-w-4xl mx-auto flex gap-3 pb-6 justify-center items-center">
          <Image className='hidden sm:block' width={140} alt='panpalz' src={img} />
           <Link href="/" className="mr-4 sm:hidden block">
           <ArrowBackIosTwoTone className='text-[#157347]'/>
           </Link>
          <h1 className="text-4xl xl:text-5xl 2xl:text-6xl font-extrabold">Terms and Conditions</h1>
        </div>


        <div className="bg-white pl-[2%] sm:pl-[20%] p-6 rounded-lg ">
          <div className="flex items-start">
            <div>
              <h2 className="text-3xl xl:text-4xl 2xl:text-5xl  sm:pb-8 sm:pt-4 py-2 font-extrabold">1. Overview</h2>
              <p className="font-medium text-2xl">Panpalz is a private social media platform designed for members aged 18 and older. By accessing or using PanPalz, you agree to these Terms and Conditions. If you do not agree, you may not use the app.</p>
              <h2 className="text-3xl xl:text-4xl 2xl:text-5xl  sm:pb-8 sm:pt-4 py-2 font-extrabold mt-4">2. Eligibility</h2>
              <div className="font-medium text-2xl ">
                <p >By using PanPat, you acknowledge and confirm:</p>
                <ul className="list-disc pl-[2%] pt-6 py-4 text-2xl ml-6">
                  <li>You are at least 18 years old.</li>
                  <li>You are responsible for providing accurate information regarding your eligibility.</li>
                </ul>
              </div>
              <h2 className="text-3xl xl:text-4xl 2xl:text-5xl  sm:pb-8 sm:pt-4 py-2 font-extrabold mt-4">3. Members Responsibility</h2>
              <ul className="list-disc font-medium pl-[2%] text-2xl ">
                <li>PanPalz is a private platform; do not share personal or identifiable information with other members.
                </li>
                <li>Interactions with others, including conversations, are solely your responsibility. Exercise caution and sound judgment.
                </li>
                <li>If you choose to meet someone outside the app or share private information, you do so at your own risk. PanPalz assumes no liability for such decisions.
                </li>
                <li>You agree not to use the app to harass, harm, threaten, or engage in inappropriate behavior with others.
                </li>
               
              </ul>
              <h2 className="text-3xl xl:text-4xl 2xl:text-5xl  sm:pb-8 sm:pt-4 py-2 font-extrabold mt-4">4. Limitation of Liability</h2>
              <ul className="list-disc pl-[2%]  text-2xl ">
                <li className='font-medium text-2xl'>PanPalz is not responsible for member-generated content or the behavior of other members.</li>
                <li className='font-medium text-2xl'>PanPalz does not guarantee the safety, compatibility, or truthfulness of any member.
                </li>
                <li className='font-medium text-2xl'>PanPalz is not liable for any direct, indirect, incidental, or consequential damages resulting from your use of the app or your interactions with others.
                </li>
              </ul>
              <h2 className="text-3xl xl:text-4xl 2xl:text-5xl  sm:pb-8 sm:pt-4 py-2 font-extrabold mt-4">5. GDPR Compliance and Data Protection</h2>

              <p className="font-medium text-2xl">PanPalz values your privacy and complies with the General Data Protection Regulation (GDPR). Your personal data will only be used for the operation of the app as outlined in our Privacy Policy. You have the right to:</p>

              <ul className='pl-[4%] text-2xl font-medium py-4 list-disc'>
                <li>
                  Access your data.
                </li>
                <li>
                  Request the correction or deletion of your data.
                </li>
              </ul>
              <p className="font-medium text-2xl">Withdraw consent for data processing at any time.For any data-related inquiries or concerns, contact us at privacy@panpalz.com.

              </p>
              <h2 className="text-3xl xl:text-4xl 2xl:text-5xl  sm:pb-8 sm:pt-4 py-2 font-extrabold mt-4">6. Prohibited Activities</h2>
              <div className="font-medium text-2xl ">
                <p>By using PanPalz, you agree not to:</p>
                <ul className="list-disc pl-[2%] pt-6 py-4 text-2xl ml-6">
               <li>Engage in hate speech, discrimination, harassment, threats, or violence.
               </li>
               <li>Share explicit, illegal, or harmful content, including child exploitation, self-harm, or violent imagery.
               </li>
               <li>Impersonate another person, misrepresent yourself, or engage in fraud.
               </li>
               <li>Spam or send unsolicited ads. You may share your business or services only if it's relevant to the conversation and the other person has agreed they want to hear more.
               </li>
               <li>Attempt to hack, disrupt, or interfere with the platform's operations.
               </li>
                </ul>
              </div>
              <h2 className="text-3xl xl:text-4xl 2xl:text-5xl  sm:pb-8 sm:pt-4 py-2 font-extrabold mt-4">7. Account Termination</h2>
              <div className="font-medium text-2xl ">
                <p>By using PanPalz, you agree not to:</p>
<ul className="list-disc pl-[2%] pt-6 py-4 text-2xl ml-6">
               <li>Engage in hate speech, discrimination, harassment, threats, or violence.
               </li>
               <li>Share explicit, illegal, or harmful content, including child exploitation, self-harm, or violent imagery.
               </li>
               <li>Impersonate another person, misrepresent yourself, or engage in fraud.
               </li>
               <li>Spam or send unsolicited ads. You may share your business or services only if it's relevant to the conversation and the other person has agreed they want to hear more.
               </li>
               <li>Attempt to hack, disrupt, or interfere with the platform's operations.
               </li>
                </ul>
              </div>
              <h2 className="text-3xl xl:text-4xl 2xl:text-5xl  sm:pb-8 sm:pt-4 py-2 font-extrabold mt-4">8. Indemnity</h2>
              <p className="font-medium text-2xl"> You agree to indemnify and hold PanPalz harmless from any claims, losses, or damages arising from your use of the app, your interactions with other members, or your breach of these Terms.</p>
             
              <h2 className="text-3xl xl:text-4xl 2xl:text-5xl  sm:pb-8 sm:pt-4 py-2 font-extrabold mt-4">9. Dispute Resolution</h2>
              <p className="font-medium text-2xl">Any disputes arising under these Terms will first be resolved through informal negotiation. If unresolved, disputes shall be settled through binding arbitration in Texas, waiving the right to a court trial or class-action lawsuit.</p>

               <h2 className="text-3xl xl:text-4xl 2xl:text-5xl  sm:pb-8 sm:pt-4 py-2 font-extrabold mt-4">10. Updates to the Terms and Conditions</h2>
              <p className="font-medium text-2xl">PanPalz may update these Terms at any time. We will notify members of significant changes through the app. Continued use of the app after changes indicates acceptance of the updated Terms.</p>

               <h2 className="text-3xl xl:text-4xl 2xl:text-5xl  sm:pb-8 sm:pt-4 py-2 font-extrabold mt-4">11. Governing Law</h2>
              <p className="font-medium text-2xl">These Terms shall be governed by the laws of Delaware, without regard to conflict of law principles.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}