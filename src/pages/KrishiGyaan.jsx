// File: src/pages/KrishiGyaan.jsx
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const categories = [
  { name: "सिंचाई", image: "https://cdn-icons-png.flaticon.com/128/2966/2966484.png", description: "फसलों की सिंचाई से संबंधित सुझाव।" },
  { name: "निराई", image: "https://cdn-icons-png.flaticon.com/128/2907/2907253.png", description: "खरपतवार नियंत्रण और निराई की विधियाँ।" },
  { name: "दवाइयाँ", image: "https://cdn-icons-png.flaticon.com/128/3081/3081797.png", description: "कीट और रोग नियंत्रण की जानकारी।" },
  { name: "बीज और मिट्टी", image: "https://cdn-icons-png.flaticon.com/128/2909/2909644.png", description: "बीज उपचार और मिट्टी परीक्षण संबंधी ज्ञान।" },
  { name: "सरकारी योजना", image: "https://cdn-icons-png.flaticon.com/128/3305/3305803.png", description: "कृषि से जुड़ी सरकारी योजनाओं की जानकारी।" },
  { name: "उर्वरक", image: "https://cdn-icons-png.flaticon.com/128/4305/4305688.png", description: "उर्वरकों के उपयोग और मात्रा का मार्गदर्शन।" },
  { name: "जैविक खेती", image: "https://cdn-icons-png.flaticon.com/128/1998/1998611.png", description: "रासायनिक मुक्त प्राकृतिक खेती के तरीके।" },
  { name: "मशीनें", image: "https://cdn-icons-png.flaticon.com/128/3464/3464210.png", description: "खेती में प्रयोग होने वाली आधुनिक मशीनें।" },
  { name: "भंडारण", image: "https://cdn-icons-png.flaticon.com/128/4052/4052984.png", description: "फसल कटाई के बाद भंडारण की विधियाँ।" },
];

export default function KrishiGyaan() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-center text-green-800 mb-6">कृषि ज्ञान केंद्र</h1>

     

      {/* सर्च बार */}
      <input
        type="text"
        placeholder="विषय खोजें जैसे 'उर्वरक', 'दवाइयाँ'..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full border border-green-300 p-2 rounded mb-8 focus:outline-none focus:ring-2 focus:ring-green-600"
      />

      {/* कार्ड्स */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {filteredCategories.map((cat, index) => (
          <div
            key={index}
            onClick={() => navigate(`/krishi-faq/${encodeURIComponent(cat.name)}`)}
            className="cursor-pointer bg-white rounded-xl shadow hover:shadow-md p-4 flex flex-col items-center border border-green-200 hover:bg-green-50 transition group"
          >
            <img src={cat.image} alt={cat.name} className="w-12 h-12 mb-2" />
            <p className="font-medium text-center text-green-800">{cat.name}</p>
            <div className="text-xs text-gray-500 text-center mt-1 group-hover:text-green-700">
              {cat.description}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
