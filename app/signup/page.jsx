"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Checkbox from "@mui/material/Checkbox";
import img from "@/assets/logo-lrg.svg";
import Image from "next/image";
import Link from "next/link";
import MailchimpForm from "../components/MailChimpForm";

export default function Page() {
  const [checked, setChecked] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleMailchimpSubmit = (e) => {
    // Prevent submission if checkbox isn’t checked
    if (!checked) {
      e.preventDefault();
      alert("Please agree to receive updates before submitting.");
    } else {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen font-plusJakarta flex flex-col items-center justify-center bg-[#f2f8f5] text-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-sm rounded-2xl p-3 min-[380px]:p-6"
      >
        <Image
          src={img}
          width={120}
          alt="PanPalz Logo"
          className="w-24 h-24 mx-auto mb-4 drop-shadow-md"
        />
        <h1 className="text-5xl font-extrabold text-[#157347]">PanPalz</h1>
        <p className="mt-1 text-gray-700 text-lg font-semibold">01.01.26</p>

        {!submitted ? (
          <>
            {/* ✅ New Mailchimp Embed */}
            <div onSubmit={handleMailchimpSubmit}>
              <MailchimpForm />
            </div>

           

            {/* Homepage Button */}
            <Link
              href="/"
              type="button"
              className="w-full mt-8 border-2 px-6 border-[#0b7945] text-[#157347] font-semibold py-2 rounded-full hover:bg-green-50 transition-all"
            >
              Homepage
            </Link>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-8"
          >
            <p className="text-2xl font-semibold text-[#157347]">Submitted!</p>
            <Link
              href="/"
              className="w-full mt-8 px-6 border-2 border-[#0b7945] text-[#157347] font-semibold py-2 rounded-full hover:bg-green-50 transition-all"
            >
              Homepage
            </Link>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
