import React, { useRef, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';

const Contact = () => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .sendForm(
        "service_bwicwql",  // EmailJS Service ID
        "template_hwpiie5",  // EmailJS Template ID
        form.current,
        "3cU9sX_wQBqxQ7BbI"  // EmailJS Public Key
      )
      .then(
        () => {
          setIsSending(false);
          form.current.reset(); // Reset form fields after sending
          toast.success("Message sent successfully! ✅", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
        },
        (error) => {
          setIsSending(false);
          console.error("Error sending message:", error);
          toast.error("Failed to send message. Please try again.", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
        }
      )
  }

  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-24 px-[12vw] md:px-[7vw] lg:px-[20vw] relative"
    >
      {/* Toast Container */}
      <ToastContainer />

      {/* Section Title */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12 relative z-10"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wide">CONTACT</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mt-3 rounded-full"></div>
        <p className="text-gray-400 mt-5 text-lg font-medium max-w-2xl mx-auto">
          I'd love to hear from you—reach out for any opportunities or questions!
        </p>
      </motion.div>

      {/* Contact Form Container */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ type: "spring", stiffness: 80, damping: 15 }}
        whileHover={{ boxShadow: "0 0 35px rgba(6, 182, 212, 0.25)" }}
        className="mt-8 w-full max-w-md bg-[#0f0b29]/95 md:bg-[#0f0b29]/75 backdrop-blur-none md:backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white/10 relative z-10 transition-shadow duration-300"
      >
        <h3 className="text-xl font-bold text-white text-center mb-6 tracking-wide text-glow">
          Connect With Me <span className="ml-1">🚀</span>
        </h3>

        <form
          ref={form} 
          onSubmit={sendEmail}
          className="flex flex-col space-y-4"
        >
          <div className="relative">
            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="w-full p-3.5 rounded-xl bg-[#141031]/95 text-white border border-gray-700/60 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition duration-300 placeholder-gray-500 text-sm font-medium"
            />
          </div>

          <div className="relative">
            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="w-full p-3.5 rounded-xl bg-[#141031]/95 text-white border border-gray-700/60 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition duration-300 placeholder-gray-500 text-sm font-medium"
            />
          </div>

          <div className="relative">
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="w-full p-3.5 rounded-xl bg-[#141031]/95 text-white border border-gray-700/60 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition duration-300 placeholder-gray-500 text-sm font-medium"
            />
          </div>

          <div className="relative">
            <textarea
              name="message"
              placeholder="Message"
              rows="4"
              required
              className="w-full p-3.5 rounded-xl bg-[#141031]/95 text-white border border-gray-700/60 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition duration-300 placeholder-gray-500 text-sm font-medium resize-none"
            />
          </div>

          {/* Send Button */}
          <motion.button
            type="submit"
            disabled={isSending}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full bg-gradient-to-r from-blue-600 to-cyan-600 py-3.5 text-white font-bold rounded-xl shadow-lg hover:opacity-95 transition-opacity cursor-pointer text-sm tracking-wide ${isSending ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {isSending ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Sending...
              </span>
            ) : "Send Message"}
          </motion.button>
        </form>
      </motion.div>
    </section>
  )
}

export default Contact;
