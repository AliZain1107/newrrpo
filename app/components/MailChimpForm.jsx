"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Checkbox from "@mui/material/Checkbox";

const COUNTRY_PLACEHOLDERS = [
  { code: "US", name: "United States", placeholder: "+1 000 000 0000", help: "Include the US country code +1 before the phone number" },
  { code: "GB", name: "United Kingdom", placeholder: "+44 0000 000000", help: "Include the GB country code +44 before the phone number" },
  { code: "CA", name: "Canada", placeholder: "+1 000 000 0000", help: "Include the CA country code +1 before the phone number" },
  { code: "AU", name: "Australia", placeholder: "+61 000 000 000", help: "Include the AU country code +61 before the phone number" },
  { code: "DE", name: "Germany", placeholder: "+49 000 0000000", help: "Include the DE country code +49 before the phone number" },
  { code: "FR", name: "France", placeholder: "+33 0 00 00 00 00", help: "Include the FR country code +33 before the phone number" },
  { code: "ES", name: "Spain", placeholder: "+34 000 000 000", help: "Include the ES country code +34 before the phone number" },
  { code: "IT", name: "Italy", placeholder: "+39 000 000 0000", help: "Include the IT country code +39 before the phone number" },
  { code: "PK", name: "Pakistan", placeholder: "+92 000 0000000", help: "Include the PK country code +92 before the phone number" },
];

export default function MailchimpForm() {
  const [formData, setFormData] = useState({
    FNAME: "",
    MMERGE10: "",
    EMAIL: "",
    PHONE: "",
  });
  const [checked, setChecked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [country, setCountry] = useState("US");

  useEffect(() => {
    // detect browser language (e.g., en-US → US)
    const lang = navigator.language?.split("-")[1] || "US";
    const match = COUNTRY_PLACEHOLDERS.find((c) => c.code === lang.toUpperCase());
    if (match) setCountry(match.code);
  }, []);

  const selectedCountry = COUNTRY_PLACEHOLDERS.find((c) => c.code === country) || COUNTRY_PLACEHOLDERS[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!checked || !formData.EMAIL) return;

    setLoading(true);

    const mcData = new FormData();
    Object.entries(formData).forEach(([key, val]) => mcData.append(key, val));

    fetch("https://gmail.us18.list-manage.com/subscribe/post?u=0baf8833b51efbb7499cce3d4&id=b346bfd43d", {
      method: "POST",
      mode: "no-cors",
      body: mcData,
    })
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

  if (submitted)
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mt-6 max-w-[500px] mx-auto text-center"
      >
        <p className="text-2xl font-semibold text-[#157347]">Submitted!</p>
      </motion.div>
    );

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mt-6 flex flex-col max-w-[500px] mx-auto items-center w-full max-w-md"
    > 
      <p className="text-sm text-gray-700 mb-3">Be the first to try it — sign up below.</p>

      {/* Name */}
      <div className="w-full mb-3">
        <label className="text-sm text-gray-600 pl-1">Name</label>
        <input
          type="text"
          name="FNAME"
          value={formData.FNAME}
          onChange={(e) => setFormData({ ...formData, FNAME: e.target.value })}
          placeholder="John Doe"
          className="w-full border-2 border-[#157347] rounded-md p-2 text-[#5c6463] focus:outline-none"
        />
      </div>

      {/* Desired Handle */}
      <div className="w-full mb-3">
        <label className="text-sm text-gray-600 pl-1">Desired Handle</label>
        <input
          type="text"
          name="MMERGE10"
          value={formData.MMERGE10}
          onChange={(e) => setFormData({ ...formData, MMERGE10: e.target.value })}
          placeholder="@john"
          className="w-full border-2 border-[#157347] rounded-md p-2 text-[#5c6463] focus:outline-none"
        />
        <p className="text-xs text-gray-500 mt-1">Reserving a handle does not guarantee availability.</p>
      </div>

      {/* Email */}
      <div className="w-full mb-3">
        <label className="text-sm text-gray-600 pl-1">
          Email Address <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          name="EMAIL"
          value={formData.EMAIL}
          onChange={(e) => setFormData({ ...formData, EMAIL: e.target.value })}
          placeholder="your@email.com"
          required
          className="w-full border-2 border-[#157347] rounded-md p-2 text-[#5c6463] focus:outline-none"
        />
        <p className="text-xs text-gray-500 mt-1">Please make sure this is the email you’ll use to sign up.</p>
      </div>

      {/* Phone */}
      <div className="w-full mb-3">
        <label className="text-sm text-gray-600 pl-1">Phone Number</label>
        <div className="flex gap-2">
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="border-2 border-[#157347] rounded-md p-2 text-[#5c6463] bg-white"
          >
            {COUNTRY_PLACEHOLDERS.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name} ({c.placeholder.split(" ")[0]})
              </option>
            ))}
          </select>
          <input
            type="text"
            name="PHONE"
            value={formData.PHONE}
            onChange={(e) => setFormData({ ...formData, PHONE: e.target.value })}
            placeholder={selectedCountry.placeholder}
            className="w-full border-2 border-[#157347] rounded-md p-2 text-[#5c6463] focus:outline-none"
          />
        </div>
        <p className="text-xs text-gray-500 mt-1">{selectedCountry.help}</p>
      </div>

      {/* Checkbox */}
      <div className="flex items-start mt-2 text-left w-full">
        <Checkbox checked={checked} onChange={(e) => setChecked(e.target.checked)} color="success" size="small" />
        <label className="text-xs text-gray-600">
          Yes, I want to receive updates, news, and offers from PanPalz. I understand I can unsubscribe at any time.
        </label>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full mt-4 bg-[#157347] text-white font-semibold py-2 rounded-full hover:bg-green-800 transition-all disabled:opacity-70"
      >
        {loading ? (
          <motion.div
            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mx-auto"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, ease: "linear", duration: 0.8 }}
          />
        ) : (
          "Subscribe"
        )}
      </button>
    </motion.form>
  );
}
