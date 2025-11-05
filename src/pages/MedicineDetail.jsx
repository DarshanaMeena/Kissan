// File: src/pages/MedicineDetail.jsx
import { useParams } from "react-router-dom";
import medicines from "../data/medicines";
import useTextToSpeech from "../hooks/useTextToSpeech";

export default function MedicineDetail() {
  const { crop } = useParams();
  const { speak, cancel, speaking } = useTextToSpeech();

  const cropData = medicines.find(
    (item) => item.crop === decodeURIComponent(crop)
  );

  if (!cropData)
    return (
      <div className="p-6 text-center text-red-600 text-lg">
        जानकारी उपलब्ध नहीं है।
      </div>
    );

  const text = `
    ${cropData.crop} की बीमारी है ${cropData.disease}।
    ${cropData.explanation}।
    इसके लिए उपयोग करें ${cropData.medicine}।
    उपयोग विधि: ${cropData.details.usage}।
    इससे लाभ होगा: ${cropData.details.benefit}।
  `;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-green-800 mb-4">
        {cropData.crop} - पूरी जानकारी
      </h1>

      <img
        src={cropData.details.img}
        alt={`${cropData.crop} spray`}
        className="w-full h-64 object-cover rounded mb-6"
      />

      <div className="space-y-3 text-gray-800 text-lg">
        <p>
          <strong>रोग:</strong> {cropData.disease}
        </p>
        <p>
          <strong>समस्या का विवरण:</strong> {cropData.explanation}
        </p>
        <p>
          <strong>उपयोग की जाने वाली दवा:</strong> {cropData.medicine}
        </p>
        <p>
          <strong>कैसे करें प्रयोग:</strong> {cropData.details.usage}
        </p>
        <p>
          <strong>क्या लाभ होगा:</strong> {cropData.details.benefit}
        </p>
      </div>

      {/* 🔊 सुनें और ⏸️ रोकें बटन */}
      <div className="mt-6 flex gap-4">
        <button
          onClick={() => speak(text)}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
        >
          🔊 सुनें
        </button>
        {speaking && (
          <button
            onClick={cancel}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
          >
            ⏸️ रोकें
          </button>
        )}
      </div>
    </div>
  );
}
