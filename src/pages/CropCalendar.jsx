import React from "react";

const cropData = [
  {
    name: "🌾 गेहूं",
    season: "रबी (अक्टूबर-मार्च)",
    sowing: "अक्टूबर - नवंबर",
    info: "ठंडी जलवायु, दो‑तीन सिंचाई; यूरिया व DAP का संतुलित प्रयोग करें।",
  },
  {
    name: "🌾 धान",
    season: "खरीफ (जून-सितम्बर)",
    sowing: "जून - जुलाई",
    info: "बहुत अधिक पानी की आवश्यकता होती है; नर्सरी बनाकर रोपाई करें।",
  },
  {
    name: "🌽 मक्का",
    season: "खरीफ / जायद",
    sowing: "जून या मार्च",
    info: "अच्छी जल निकासी ज़रूरी है; निराई‑गुड़ाई समय पर करें।",
  },
  {
    name: "🌱 चना",
    season: "रबी (अक्टूबर-नवंबर)",
    sowing: "अक्टूबर - नवंबर",
    info: "कम पानी में उगता है; DAP की थोड़ी मात्रा पर्याप्त रहती है।",
  },
  {
    name: "🌾 बाजरा",
    season: "खरीफ (जुलाई-अक्टूबर)",
    sowing: "जुलाई की शुरुआत",
    info: "रेतीली मिट्टी में भी उपयुक्त; कम वर्षा में अच्छा फसल।",
  },
  {
    name: "🌿 मूंग",
    season: "खरीफ / जायद",
    sowing: "जून-जुलाई या मार्च-अप्रैल",
    info: "मिट्टी की उर्वरता सुधारता है; सिंचाई कम चाहिए।",
  },
  {
    name: "🌻 सरसों",
    season: "रबी (अक्टूबर-मार्च)",
    sowing: "अक्टूबर",
    info: "थोड़ी ठंडी जलवायु में बढ़िया उपज; मिट्टी में दोहरी फसल संभव।",
  },
  {
    name: "🥔 आलू",
    season: "रबी / जायद",
    sowing: "अक्टूबर - दिसंबर या फ़रवरी",
    info: "ठंडी जलवायु में उगाएं; फफूंदी पर नियंत्रण रखें।",
  },
  {
    name: "🧵 कपास",
    season: "खरीफ (जून - अक्टूबर)",
    sowing: "जून",
    info: "गरम और सूखी जलवायु में अच्छी फसल; पानी नियंत्रित रखें।",
  },
  {
    name: "🍅 टमाटर",
    season: "रबी / जायद",
    sowing: "नवंबर - दिसंबर या फरवरी",
    info: "धूप पसंद; अच्छी जल निकासी और समय पर खुरपाई।",
  },
  {
    name: "🍲 मसूर",
    season: "रबी (अक्टूबर - मार्च)",
    sowing: "अक्टूबर में",
    info: "सूखी जलवायु में उपयुक्त; मिट्टी की उर्वरता में मददगार।",
  },
  {
    name: "🌿 अरहर",
    season: "खरीफ (जून - अक्टूबर)",
    sowing: "जून - जुलाई",
    info: "गरम मौसम में उगाई जाती है; न्यून सिंचाई पर्याप्त।",
  },
];

const CropCalendar = () => {
  return (
    <section className="py-10 px-6 bg-green-50">
      <h2 className="text-3xl font-bold text-center text-green-800 mb-6">
        📅 किसान कैलेंडर / मौसम अनुसार फसल योजना
      </h2>
      <p className="text-center text-gray-600 mb-10">
        मौसम के अनुसार कौन सी फसल कब बोई जाए और कैसे उसका सही उत्पादन हो – जानिए नीचे:
      </p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {cropData.map((crop, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 p-6 rounded-xl shadow-md hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-green-700 mb-2">{crop.name}</h3>
            <p><strong>मौसम:</strong> {crop.season}</p>
            <p><strong>बुवाई का समय:</strong> {crop.sowing}</p>
            <p><strong>जानकारी:</strong> {crop.info}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CropCalendar;