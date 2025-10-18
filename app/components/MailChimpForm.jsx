// "use client";
// import { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import Checkbox from "@mui/material/Checkbox";


// export default function MailchimpForm() {
//   const [formData, setFormData] = useState({
//     FNAME: "",
//     MMERGE10: "",
//     EMAIL: "",
//     PHONE: "",
//   });
//   const [checked, setChecked] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [submitted, setSubmitted] = useState(false);

 

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!checked || !formData.EMAIL) return;

//     setLoading(true);

//     const mcData = new FormData();
//     Object.entries(formData).forEach(([key, val]) => mcData.append(key, val));

//     fetch("https://gmail.us18.list-manage.com/subscribe/post?u=0baf8833b51efbb7499cce3d4&id=b346bfd43d", {
//       method: "POST",
//       mode: "no-cors",
//       body: mcData,
//     })
//       .then(() => {
//         setTimeout(() => {
//           setLoading(false);
//           setSubmitted(true);
//         }, 1500);
//       })
//       .catch(() => {
//         setTimeout(() => {
//           setLoading(false);
//           setSubmitted(true);
//         }, 1500);
//       });
//   };

//   if (submitted)
//     return (
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="mt-6 max-w-[500px] mx-auto text-center"
//       >
//         <p className="text-2xl font-semibold text-[#157347]">Submitted!</p>
//       </motion.div>
//     );

//   return (
//     <motion.form
//       onSubmit={handleSubmit}
//       initial={{ opacity: 0, y: 30 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6 }}
//       className="mt-6 flex flex-col bg-white  mx-auto items-center w-full "
//     > 
//           <h2 className="sm:text-2xl px-3 text-xl self-start pt-4 font-bold pb-2">Subscribe</h2>

//       <p className="text-sm !text-end self-end text-gray-700 mb-3"> <span className="text-red-500">*</span>indicated required</p>

//       <div className="w-full text-start mb-3">
//         <label className="text-base text-start text-gray-900  pl-1">Name</label>
//         <input
//           type="text"
//           name="FNAME"
//           value={formData.FNAME}
//           onChange={(e) => setFormData({ ...formData, FNAME: e.target.value })}
//           className="w-full border-2 border-[#c9c9c9] rounded-md p-2 text-[#5c6463] focus:outline-none"
//         />
//       </div>

//       {/* Desired Handle */}
//       <div className="w-full text-start mb-3">
//         <label className="text-base text-start text-gray-900  pl-1">Desired Handle</label>
//         <input
//           type="text"
//           name="MMERGE10"
//           value={formData.MMERGE10}
//           onChange={(e) => setFormData({ ...formData, MMERGE10: e.target.value })}
//           className="w-full border-2 border-[#c9c9c9] rounded-md p-2 text-[#5c6463] focus:outline-none"
//         />
//         <p className="text-sm text-gray-400 mt-1">Reserving a handle does not guarantee availability.</p>
//       </div>

//       {/* Email */}
//       <div className="w-full text-start mb-3">
//         <label className="text-base text-gray-900 pl-1">
//           Email Address <span className="text-red-500">*</span>
//         </label>
//         <input
//           type="email"
//           name="EMAIL"
//           value={formData.EMAIL}
//           onChange={(e) => setFormData({ ...formData, EMAIL: e.target.value })}
//           required
//           className="w-full border-2 border-[#c9c9c9] rounded-md p-2 text-[#5c6463] focus:outline-none"
//         />
//         <p className="text-sm text-gray-400 mt-1">Please make sure this is the email you'll use to sign up.</p>
//       </div>

//       {/* Phone */}
//       <div className="w-full text-start mb-3">
//         <label className="text-base text-start text-gray-900  pl-1">Phone Number</label>
//         <div className="flex gap-2">
         
//           <input
//             type="text"
//             name="PHONE"
//             value={formData.PHONE}
//             onChange={(e) => setFormData({ ...formData, PHONE: e.target.value })}
//             className="w-full border-2 border-[#c9c9c9] rounded-md p-2 text-[#5c6463] focus:outline-none"
//           />
//         </div>
//         <p className="text-sm text-gray-400 mt-1">No spam, just one message. Used to assign your handle</p>
//       </div>

//       {/* Checkbox */}
//       <div className="flex items-start mt-2 text-left w-full">
//         <Checkbox checked={checked} onChange={(e) => setChecked(e.target.checked)} color="success" size="small" />
//         <label className="text-xs text-start text-gray-600">
//           Yes, I want to receive updates, news, and offers from PanPalz. I understand I can unsubscribe at any time.
//         </label>
//       </div>

//       {/* Submit */}
//       <button
//         type="submit"
//         disabled={loading}
//         className="w-full mt-4 bg-[#157347] text-white font-semibold py-2 rounded-full hover:bg-green-800 transition-all disabled:opacity-70"
//       >
//         {loading ? (
//           <motion.div
//             className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mx-auto"
//             animate={{ rotate: 360 }}
//             transition={{ repeat: Infinity, ease: "linear", duration: 0.8 }}
//           />
//         ) : (
//           "Subscribe"
//         )}
//       </button>
//     </motion.form>
//   );
// }
