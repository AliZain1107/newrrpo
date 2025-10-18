// import React from 'react'
// import siteLogo from '@/assets/site-logo.svg'; 
// import Link from 'next/link';
// import Image from 'next/image';



// export default function Navbar() {
//   return (
//     <div className='font-plusJakarta'>
//          <nav className="py-4 w-full px-8 flex items-center justify-between">
//         <div className="flex items-center gap-2">
//           <Image src={siteLogo} alt="Logo" width={126} height={126} />
//         </div>

//     <div className='flex justify-center items-center gap-2'>

//         <ul className="hidden md:flex items-center gap-8 font-medium text-gray-800">
//           <li><Link href="/#home">Home</Link></li>
//           <li><Link href="/#preview">Preview</Link></li>
//           <li><Link href="/#media">Media</Link></li>
//           <li><Link href="/#collaboration">Collaboration</Link></li>
//         </ul>

//         <Link
//           href="/signup"
//           className="hidden md:inline-block bg-[#157347] hover:bg-[#11633d] text-white px-5 py-2 rounded-full text-sm font-semibold"
//           >
//           Reserve Your Handle
//         </Link>
//             </div>
//       </nav>
//     </div>
//   )
// }


'use client';
import React, { useState } from 'react';
import siteLogo from '@/assets/site-logo.svg'; 
import Link from 'next/link';
import Image from 'next/image';
import { Close, MenuBook, MenuBookOutlined } from '@mui/icons-material';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="font-plusJakarta fixed top-0 left-0 w-full bg-white  z-50">
      <nav className="py-2 sm:border-b-0 border-b border-[#e3e3e3] sm:py-4 px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image src={siteLogo} alt="Logo" width={126} height={126} />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <ul className="flex items-center gap-8 font-bold text-lg text-gray-800">
            <li><Link href="/#home" scroll={true}>Home</Link></li>
            <li><Link href="/#preview" scroll={true}>Preview</Link></li>
            <li><Link href="/#media" scroll={true}>Media</Link></li>
            <li><Link href="/#collaboration" scroll={true}>Collaboration</Link></li>
          </ul>
          <Link
            href="/signup"
            className="bg-[#157347] hover:bg-[#11633d] text-white px-5 py-2 rounded-full text-sm font-semibold"
          >
            Reserve Your Handle
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={handleToggle}
          className="md:hidden text-gray-800 focus:outline-none"
        >
          {isOpen ? <Close size={28} /> : <MenuBookOutlined size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}

      {isOpen && (
        <div className="md:hidden bg-white shadow-lg sm:shadow-none border-t border-gray-200 animate-slideDown">
          <ul className="flex flex-col items-center gap-6 py-6 font-medium text-gray-800">
            <li>
              <Link href="/#home" onClick={closeMenu}>Home</Link>
            </li>
            <li>
              <Link href="/#preview" onClick={closeMenu}>Preview</Link>
            </li>
            <li>
              <Link href="/#media" onClick={closeMenu}>Media</Link>
            </li>
            <li>
              <Link href="/#collaboration" onClick={closeMenu}>Collaboration</Link>
            </li>
            <li>
              <Link
                href="/signup"
                onClick={closeMenu}
                className="bg-[#157347] hover:bg-[#11633d] text-white px-5 py-2 rounded-full text-sm font-semibold"
              >
                Reserve Your Handle
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
