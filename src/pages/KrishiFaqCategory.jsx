// File: src/pages/KrishiFaqCategory.jsx
import { useParams } from "react-router-dom";
import krishiFaq from "../data/krishiFaq";
import useTextToSpeech from "../hooks/useTextToSpeech";
import { Volume2 } from "lucide-react";

export default function KrishiFaqCategory() {
  const { category } = useParams();
  const { speak } = useTextToSpeech();

  const filteredFaq = krishiFaq.filter((faq) => faq.category === category);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-green-800 text-center mb-6">
        "{category}" से जुड़े सवाल
      </h1>

      {filteredFaq.length > 0 ? (
        <div className="space-y-4">
          {filteredFaq.map((faq, index) => (
            <div
              key={index}
              className="bg-green-50 border border-green-200 p-4 rounded-lg"
            >
              <div className="font-semibold text-green-900 mb-2">{faq.question}</div>
              <div className="text-gray-800 text-sm">{faq.answer}</div>
              <button
                onClick={() => speak(faq.answer)}
                className="mt-2 flex items-center text-green-600 hover:text-green-800 text-sm"
              >
                <Volume2 size={16} className="mr-1" /> सुनें
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600">इस श्रेणी में कोई सवाल नहीं मिला।</p>
      )}
    </div>
  );
}
