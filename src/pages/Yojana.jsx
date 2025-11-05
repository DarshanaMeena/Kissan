import React from 'react';
import { FaMoneyBillWave, FaShieldAlt, FaCreditCard, FaTint, FaHandHoldingUsd, FaLeaf, FaShoppingBasket } from 'react-icons/fa'; // Icons for better visual appeal

const Yojana = () => {
  
  // योजनाओं का डाटा एक Array में
  const schemesData = [
    {
      id: 1,
      title: "1. प्रधानमंत्री किसान सम्मान निधि (PM-KISAN)",
      icon: FaMoneyBillWave,
      color: "border-green-500",
      description: "यह योजना भूमिधारक किसानों को प्रति वर्ष ₹6,000 की प्रत्यक्ष आय सहायता (Direct Income Support) प्रदान करती है, जो ₹2,000 की तीन समान किस्तों में सीधे उनके बैंक खातों (DBT) में भेजी जाती है।",
      link: "https://pmkisan.gov.in/",
    },
    {
      id: 2,
      title: "2. प्रधानमंत्री फसल बीमा योजना (PMFBY)",
      icon: FaShieldAlt,
      color: "border-blue-500",
      description: "प्राकृतिक आपदाओं, कीटों या बीमारियों के कारण फसल खराब होने की स्थिति में किसानों को बीमा कवरेज और आर्थिक सुरक्षा प्रदान करती है।",
      link: "https://pmfby.gov.in/",
    },
    {
      id: 3,
      title: "3. किसान क्रेडिट कार्ड योजना (KCC)",
      icon: FaCreditCard,
      color: "border-yellow-600",
      description: "किसानों को कृषि और उससे जुड़ी गतिविधियों के लिए कम ब्याज दर पर (7% और समय पर भुगतान पर 4% तक) अल्पकालिक ऋण (Short-Term Credit) उपलब्ध कराती है।",
      link: "https://www.india.gov.in/scheme-kisan-credit-card",
    },
    {
      id: 4,
      title: "4. प्रधानमंत्री कृषि सिंचाई योजना (PMKSY - 'Per Drop More Crop')",
      icon: FaTint,
      color: "border-cyan-500",
      description: "इस योजना का मुख्य उद्देश्य सूक्ष्म सिंचाई (Micro Irrigation) को बढ़ावा देना है। यह ड्रिप और स्प्रिंकलर सिंचाई प्रणालियों (Drip and Sprinkler systems) को अपनाने के लिए किसानों को वित्तीय सहायता प्रदान करती है।",
      link: "https://pmksy.gov.in/",
    },
    {
      id: 5,
      title: "5. प्रधानमंत्री किसान मानधन योजना (PM-KMY)",
      icon: FaHandHoldingUsd,
      color: "border-purple-500",
      description: "यह एक स्वैच्छिक और अंशदायी पेंशन योजना है। 60 वर्ष की आयु के बाद छोटे और सीमांत किसानों को प्रति माह ₹3,000 की सुनिश्चित पेंशन (Pension) प्रदान करना इसका लक्ष्य है।",
      link: "https://pmkmy.gov.in/",
    },
    {
      id: 6,
      title: "6. मृदा स्वास्थ्य कार्ड योजना (Soil Health Card Scheme)",
      icon: FaLeaf,
      color: "border-amber-700",
      description: "किसानों को उनकी मिट्टी की उर्वरता (Soil Fertility) और पोषक तत्वों की स्थिति का पता लगाने के लिए एक 'मृदा स्वास्थ्य कार्ड' प्रदान करती है। यह कार्ड उर्वरकों के सही उपयोग की सिफारिशें देता है।",
      link: "https://www.soilhealth.dac.gov.in/",
    },
    {
      id: 7,
      title: "7. ई-नाम (e-NAM) - राष्ट्रीय कृषि बाजार",
      icon: FaShoppingBasket,
      color: "border-red-500",
      description: "यह पूरे देश में कृषि उत्पादों की ऑनलाइन खरीद-बिक्री के लिए एक एकीकृत इलेक्ट्रॉनिक ट्रेडिंग पोर्टल है, जिससे किसान अपनी उपज के लिए बेहतर मूल्य (Better Price) प्राप्त कर सकते हैं।",
      link: "https://www.enam.gov.in/",
    },
  ];

  return (
    <div className="container mx-auto p-4 sm:p-8 bg-gray-50">
      <h1 className="text-4xl font-extrabold text-gray-800 mb-2 text-center">
        किसानों के लिए प्रमुख सरकारी योजनाएँ 🇮🇳
      </h1>
      <p className="text-xl text-gray-600 mb-10 text-center">
        भारत सरकार की वे योजनाएँ जिनसे किसान लाभ उठा सकते हैं।
      </p>

      {/* योजना कार्ड्स का ग्रिड */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {schemesData.map((yojana) => (
          <div 
            key={yojana.id} 
            className={`bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 ${yojana.color}`}
          >
            <yojana.icon className={`text-3xl text-gray-700 mb-3`} />
            
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              {yojana.title}
            </h2>
            
            <p className="text-gray-600 text-base mb-4">
              {yojana.description}
            </p>
            
            <a 
              href={yojana.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-600 font-semibold hover:text-blue-800 transition-colors inline-flex items-center"
            >
              आधिकारिक वेबसाइट पर जाएँ 
              <span className="ml-2">→</span>
            </a>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Yojana;