



"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Checkbox from "@mui/material/Checkbox";
import img from '@/assets/logo-lrg.svg'
import Image from "next/image";
import Link from "next/link";

export default function Page() {
  const [email, setEmail] = useState("");
  const [checked, setChecked] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !checked) return; 

    setLoading(true);

    const formData = new FormData();
    formData.append("EMAIL", email);

    fetch(
      "https://gmail.us18.list-manage.com/subscribe/post?u=0baf8833b51efbb7499cce3d4&id=b346bfd43d",
      {
        method: "POST",
        mode: "no-cors", 
        body: formData,
      }
    )
      .then(() => {
        setTimeout(() => {
          setLoading(false);
          setSubmitted(true);
        }, 1500);
      })
      .catch(() => {
        setTimeout(() => {
          setLoading(false);
          setSubmitted(true);
        }, 1500);
      });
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
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-6 flex flex-col items-center"
          >
            <p className="text-sm text-gray-700 mb-3">
              Be notified when we launch.
            </p>

            <div className="relative w-full pl-1 flex justify-start items-start flex-col rounded-md border-2 border-[#157347] max-w-md">
              <label
                htmlFor="email"
                className="pl-2 px-1 text-gray-600 text-sm"
              >
                Your Email
              </label>
              <input
                type="email"
                id="email"
                name="EMAIL"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                required
                placeholder="your@email.com"
                className="w-full p-2 font-semibold py-0 pb-1 rounded-md text-[#5c6463] placeholder:text-[#a2adab] focus:outline-none focus:border-[#0b7945]"
              />
            </div>

            <div className="flex items-start mt-3 text-left">
              <Checkbox
                checked={checked}
                onChange={(e) => setChecked(e.target.checked)}
                color="success"
                size="small"
              />
              <label className="text-xs text-gray-600">
                Yes, I want to receive updates, news, and offers from PanPalz. I
                understand I can unsubscribe at any time.
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-4 bg-[#157347] text-white font-semibold py-2 rounded-full hover:bg-green-800 transition-all disabled:opacity-70"
            >
              {loading ? (
                <motion.div
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mx-auto"
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 0.8,
                  }}
                />
              ) : (
                "Submit"
              )}
            </button>

            <Link
            href="/"
              type="button"
              className="w-full mt-3 border-2 border-[#0b7945] text-[#157347] font-semibold py-2 rounded-full hover:bg-green-50 transition-all"
            >
              Homepage
            </Link>
          </motion.form>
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
              className="w-full mt-6 border-2 border-[#0b7945] text-[#157347] font-semibold py-2 rounded-full hover:bg-green-50 transition-all"
            >
              Homepage
            </Link>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
