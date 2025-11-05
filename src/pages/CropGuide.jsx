// File: src/pages/CropGuide.jsx

import React from "react";
import wheat from "../assets/wheat.jpeg";
import rice from "../assets/rice.jpeg";
import maize from "../assets/maize.jpeg";
import mustard from "../assets/mustard.jpeg";
import soybean from "../assets/soybean.jpeg";
import cotton from "../assets/cotton.jpeg";
import chana from "../assets/chana.jpeg";
import dal from "../assets/dal.jpeg";

const crops = [
  {
    name: "गेहूं",
    image: maize,
    season: "अक्टूबर - नवंबर",
    soil: "काली और दोमट मिट्टी",
    temp: "15°C - 20°C",
    pros: "उच्च उत्पादन, लंबे समय तक भंडारण संभव",
    cons: "ज्यादा पानी की ज़रूरत",
  },
  {
    name: "धान",
    image: rice,
    season: "जून - जुलाई",
    soil: "जलयुक्त और चिकनी मिट्टी",
    temp: "20°C - 30°C",
    pros: "भारत में मुख्य भोजन, निर्यात भी होता है",
    cons: "बहुत अधिक पानी की आवश्यकता, कीटों से खतरा",
  },
  {
    name: "मक्का",
    image: wheat,
    season: "जुलाई - अगस्त",
    soil: "बलुई दोमट मिट्टी",
    temp: "18°C - 27°C",
    pros: "चारा, तेल और भोजन के रूप में उपयोगी",
    cons: "जलवायु परिवर्तन पर निर्भर",
  },
  {
    name: "सरसों",
    image: mustard,
    season: "अक्टूबर - नवंबर",
    soil: "रेतीली दोमट मिट्टी",
    temp: "10°C - 25°C",
    pros: "तेल, हरी खाद, पशु चारा",
    cons: "कीट और फफूंदी से प्रभावित",
  },
  {
    name: "सोयाबीन",
    image: soybean,
    season: "जून - जुलाई",
    soil: "काली मिट्टी",
    temp: "20°C - 30°C",
    pros: "तेल और चारे के लिए फायदेमंद",
    cons: "अत्यधिक वर्षा से नुकसान",
  },
  {
    name: "कपास",
    image: cotton,
    season: "जुलाई - अगस्त",
    soil: "काली मिट्टी",
    temp: "25°C - 35°C",
    pros: "कपड़ा उद्योग के लिए जरूरी",
    cons: "कीटों का अधिक प्रभाव",
  },
  {
    name: "चना (चना दाल)",
    image: chana,
    season: "अक्टूबर - नवंबर",
    soil: "दोमट मिट्टी",
    temp: "15°C - 25°C",
    pros: "प्रोटीन का अच्छा स्रोत",
    cons: "जल भराव से नुकसान",
  },
  {
    name: "अरहर दाल (तुअर)",
    image: dal,
    season: "जुलाई - अगस्त",
    soil: "बलुई दोमट मिट्टी",
    temp: "20°C - 30°C",
    pros: "मुख्य दालों में से एक, अच्छी आय का स्रोत",
    cons: "कीट नियंत्रण में ध्यान देना ज़रूरी",
  },
];

export default function CropGuide() {
  return (
    <div className="min-h-screen bg-green-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-green-800 text-center mb-10">
          फसल मार्गदर्शन
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {crops.map((crop, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={crop.image}
                alt={crop.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-5 space-y-2">
                <h2 className="text-2xl font-semibold text-green-700">{crop.name}</h2>
                <p><strong>बुवाई का समय:</strong> {crop.season}</p>
                <p><strong>मिट्टी:</strong> {crop.soil}</p>
                <p><strong>तापमान:</strong> {crop.temp}</p>
                <p><strong>लाभ:</strong> {crop.pros}</p>
                <p><strong>नुकसान:</strong> {crop.cons}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
