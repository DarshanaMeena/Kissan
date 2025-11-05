// File: src/pages/Contact.jsx

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-green-50 to-white py-12 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Side - Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h2 className="text-4xl font-bold text-green-800">संपर्क करें</h2>
          <p className="text-gray-700 text-lg">
            यदि आपको कृषि से संबंधित कोई सवाल है, तो हमसे संपर्क करें। हमारी टीम जल्द ही आपसे संपर्क करेगी।
          </p>
          <div className="text-gray-800">
            <p><strong>📞 फ़ोन:</strong> +91 6260124224</p>
            <p><strong>✉️ ईमेल:</strong> support@kisanconnect.com</p>
            <p><strong>📍 पता:</strong> कृषि भवन,  Khargone, भारत</p>
          </div>
        </motion.div>

        {/* Right Side - Form */}
        <motion.form
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white shadow-lg rounded-xl p-8 space-y-5"
        >
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">आपका नाम</label>
            <input
              type="text"
              placeholder="पूरा नाम"
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">ईमेल</label>
            <input
              type="email"
              placeholder="example@gmail.com"
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">संदेश</label>
            <textarea
              rows="5"
              placeholder="अपना संदेश यहां लिखें..."
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-green-600 text-white font-semibold py-3 rounded-md hover:bg-green-700 transition"
          >
            संदेश भेजें
          </button>
        </motion.form>
      </div>
    </section>
  );
}
