// File: src/pages/CropMedicine.jsx
import { motion } from "framer-motion";
import medicines from "../data/medicines";
import useTextToSpeech from "../hooks/useTextToSpeech";
import { useNavigate } from "react-router-dom";

export default function CropMedicine() {
  const { speak, cancel, speaking } = useTextToSpeech();
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-center mb-10 text-green-800">
        फसल कीट एवं रोग नियंत्रण
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {medicines.map((item, index) => {
          const fullText = `${item.crop} की बीमारी है ${item.disease}। ${item.explanation}। इसके लिए उपयोग करें ${item.medicine}। उपयोग विधि: ${item.details.usage}। इससे लाभ होगा: ${item.details.benefit}।`;

          return (
            <motion.div
              key={index}
              className="bg-green-50 border border-green-200 p-6 rounded-xl shadow hover:shadow-xl transition"
              whileHover={{ scale: 1.03 }}
            >
              <img
                src={item.image}
                alt={item.crop}
                className="w-full h-40 object-cover rounded mb-4"
              />
              <h2 className="text-xl font-semibold text-center text-green-900">
                {item.crop}
              </h2>
              <p className="text-sm mt-2 text-center text-gray-800">
                <strong>रोग:</strong> {item.disease}
              </p>
              <p className="text-sm text-center mt-1 text-gray-700">
                {item.explanation}
              </p>
              <p className="text-sm text-center mt-2 font-medium text-green-900">
                <strong>दवा:</strong> {item.medicine}
              </p>

              {/* 🔊 सुनें और ⏸️ रोकें */}
              <div className="mt-4 flex justify-center gap-2">
                <button
                  onClick={() => speak(fullText)}
                  className="text-green-700 font-medium hover:underline"
                >
                  🔊 सुनें
                </button>
                {speaking && (
                  <button
                    onClick={cancel}
                    className="text-red-600 font-medium hover:underline"
                  >
                    ⏸️ रोकें
                  </button>
                )}
              </div>

              {/* ➡️ Details Button */}
              <button
                onClick={() => navigate(`/medicine/${item.crop}`)}
                className="mt-3 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded"
              >
                पूरी जानकारी देखें
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
