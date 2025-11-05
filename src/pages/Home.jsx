import { Link } from "react-router-dom";
import { motion } from "framer-motion";
// ❌ लोकल इमेज इंपोर्ट हटा दिए गए हैं ताकि फ़ाइल पाथ की एरर न आए।
// ✅ इसके बजाय, हमने react-icons/fa से खेती से संबंधित आइकनों को इंपोर्ट किया है।
import { FaTractor, FaBug, FaSeedling, FaChartLine, FaHandsHelping, FaQuestionCircle, FaUserCheck, FaMapMarkerAlt } from "react-icons/fa";
import CropCalendar from "./CropCalendar";

export default function Home() {
  
  // मुख्य फीचर कार्ड्स का डाटा
  const featureCards = [
    { 
      title: "🌾 फसल मार्गदर्शन", 
      link: "/crop-guide", 
      icon: FaSeedling,
      description: "अपनी मिट्टी और मौसम के लिए सबसे उपयुक्त फसल की जानकारी प्राप्त करें।"
    },
    { 
      title: "💊 दवाइयाँ और रोग निवारण", 
      link: "/crop-medicine", 
      icon: FaBug,
      description: "फसलों में लगने वाले कीटों और रोगों के लिए सही दवाइयाँ और रोकथाम के उपाय।"
    },
    { 
      title: "🏛 सरकारी योजनाएं", 
      link: "/yojana", 
      icon: FaHandsHelping,
      description: "केंद्र और राज्य सरकार की सभी कृषि योजनाओं की जानकारी, लाभ और आवेदन प्रक्रिया।"
    },
    { 
      title: "❓ कृषि FAQs", 
      link: "/krishi-gyaan", 
      icon: FaQuestionCircle,
      description: "कृषि से जुड़े सामान्य सवालों के विशेषज्ञ द्वारा दिए गए उत्तरों का संग्रह।"
    },
    // नए फीचर (जल्द आ रहे हैं)
    { 
      title: "💰 बाज़ार भाव (जल्द आ रहा है)", 
      link: "#", 
      icon: FaChartLine,
      description: "अपनी फसल का आज का बाज़ार मूल्य जानें (मंडी दरें)।"
    },
    { 
      title: "🛰 मौसम की सलाह (जल्द आ रहा है)", 
      link: "#", 
      icon: FaMapMarkerAlt,
      description: "अगले 7 दिनों का सटीक मौसम पूर्वानुमान और कृषि सलाह।"
    },
  ];

  return (
    <div className="font-sans bg-white text-gray-800">
      {/* ✅ Hero Section */}
      <div className="relative h-screen w-full overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover"
        >
          <source src="/assets/farming-hero.mp4" type="video/mp4" />
          आपका ब्राउज़र वीडियो प्ले नहीं कर पा रहा है।
        </video>

        {/* Overlay Content */}
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-white text-center px-4">
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            किसानConnect: स्मार्ट खेती का साथी
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl max-w-xl mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            फसल मार्गदर्शन, दवाइयाँ और सरकारी योजनाएं – सब कुछ एक ही जगह!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <Link
              to="/crop-guide"
              className="bg-gradient-to-r from-green-500 to-lime-500 hover:from-green-600 hover:to-lime-600 text-white px-8 py-4 rounded-full text-xl font-bold shadow-2xl shadow-green-500/50 transition duration-300 transform hover:scale-105"
            >
              खेती शुरू करें
            </Link>
          </motion.div>
        </div>
      </div>

      {/* 🌟 मुख्य सेवाएँ (Feature Cards) */}
      <section className="py-20 px-6 bg-gray-100" id="services">
        <h2 className="text-4xl font-bold text-center mb-12 text-green-700">हमारी मुख्य सेवाएँ</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {featureCards.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-xl p-8 text-left border-t-4 border-green-500 transition cursor-pointer"
            >
              <item.icon className="text-4xl text-green-600 mb-4" />
              <Link to={item.link} className="block">
                <h3 className="text-2xl font-bold text-gray-800 mb-2 hover:text-green-700 transition">
                  {item.title}
                </h3>
              </Link>
              <p className="text-gray-600">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🚜 किसानConnect क्यों? (Why KisanConnect) - Using Icons */}
      <section className="py-20 px-6 bg-white max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-green-700">डिजिटल खेती का महत्व</h2>
        <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
          {/* किसान का महत्व */}
          <div className="bg-green-50 p-8 rounded-xl shadow-lg border-l-4 border-green-500">
            <FaTractor className="text-6xl text-green-700 mb-4 mx-auto" />
            <p className="text-lg leading-relaxed text-gray-700 text-center">
              भारत में खेती सिर्फ एक काम नहीं, एक परंपरा है। यह जीवन का आधार है और देश की आर्थिक रीढ़ भी। किसानConnect आपको सही जानकारी और आधुनिक तकनीक के ज़रिए कम लागत में अधिक उत्पादन और आय प्राप्त करने में मदद करता है।
            </p>
          </div>
          
          {/* तकनीक का महत्व */}
          <div className="bg-blue-50 p-8 rounded-xl shadow-lg border-l-4 border-blue-500">
            <FaUserCheck className="text-6xl text-blue-700 mb-4 mx-auto" />
            <p className="text-lg leading-relaxed text-gray-700 text-center">
              तकनीक का उपयोग करके, किसान फसल के जोखिमों (जैसे मौसम, कीट) को कम कर सकते हैं। डिजिटल खेती से किसान बाज़ार के मूल्यों को जानकर अपनी उपज सही समय पर और सही दाम पर बेच सकते हैं।
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* फायदे */}
          <div className="bg-green-100 p-8 rounded-xl shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold mb-4 text-green-800 flex items-center">
              <FaSeedling className="mr-3" /> खेती के फायदे
            </h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>स्वतंत्र आजीविका और आत्मनिर्भरता</li>
              <li>स्थानीय रोजगार और ग्रामीण अर्थव्यवस्था को बढ़ावा</li>
              <li>प्राकृतिक संसाधनों (पानी, मिट्टी) का बेहतर उपयोग</li>
              <li>बाज़ार में सीधी पहुँच और बेहतर मुनाफा</li>
            </ul>
          </div>

          {/* नुकसान/चुनौतियां */}
          <div className="bg-red-100 p-8 rounded-xl shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold mb-4 text-red-700 flex items-center">
              <FaBug className="mr-3" /> संभावित चुनौतियां
            </h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>मौसम पर अत्यधिक निर्भरता (सूखा/बाढ़)</li>
              <li>कीट व रोगों का तेजी से फैलना</li>
              <li>बाजार में मूल्य की अनिश्चितता और बिचौलियों की समस्या</li>
              <li>नई तकनीकी जानकारी तक पहुँच का अभाव</li>
            </ul>
          </div>
        </div>
      </section>
      
      {/* Crop Calendar Section (unchanged) */}
      <section>
        <div>
          <CropCalendar />
        </div>
      </section>


      {/* 🎬 YouTube Videos Section (unchanged) */}
      <section className="py-20 px-6 bg-gray-100">
        <h2 className="text-4xl font-bold text-center mb-12 text-green-700">खेती सीखें वीडियो से 🎥</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "कम लागत में ज़्यादा फसल",
              url: "https://www.youtube.com/embed/v7QKBN-Y_Ec?si=oN8Efw9fWGOFlO66",
            },
            {
              title: "टपक सिंचाई प्रणाली",
              url: "https://www.youtube.com/embed/R0-cWnTp0n4?si=Q-v_n8w0VsK6eowY",
            },
            {
              title: "मिट्टी की जांच कैसे करें",
              url: "https://www.youtube.com/embed/yzjBKG6lMAs?si=fDq8agL1KmHNw9VN",
            },
          ].map((video, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition"
            >
              <iframe
                className="w-full h-48 rounded-md"
                src={video.url}
                title={video.title}
                frameBorder="0"
                allowFullScreen
              ></iframe>
              <p className="text-center mt-2 font-medium">{video.title}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ❓ FAQs (Updated with better answers) */}
      <section className="py-20 px-6 bg-white max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-green-700">अक्सर पूछे जाने वाले सवाल ❓</h2>
        <div className="space-y-6">
          {[
            {
              question: "❓ मुझे मेरी ज़मीन के लिए कौन सी फसल उपयुक्त है?",
              answer: "👉 **मृदा परीक्षण (Soil Testing)** करवाएं। रिपोर्ट के आधार पर आपको अपनी मिट्टी के पोषक तत्वों और pH स्तर का पता चलेगा। इसके बाद, **फसल मार्गदर्शन** सेक्शन का उपयोग करके विशेषज्ञ की सलाह लें।",
            },
            {
              question: "❓ खेती के लिए कौन-सी सरकारी सब्सिडी मिलती है?",
              answer: "👉 **सरकारी योजनाएं** सेक्शन देखें। इसमें ट्रैक्टर, बीज, खाद, सूक्ष्म सिंचाई (ड्रिप/स्प्रिंकलर) और कृषि उपकरणों पर सब्सिडी की विस्तृत जानकारी उपलब्ध है।",
            },
            {
              question: "❓ किसान क्रेडिट कार्ड (KCC) कैसे बनवाएं?",
              answer: "👉 KCC के लिए आप अपने नजदीकी **सरकारी बैंक (SBI, PNB)** या **CSC केंद्र** पर आवश्यक दस्तावेज़ (आधार कार्ड, पैन कार्ड, ज़मीन के कागज़ात) के साथ आवेदन कर सकते हैं।",
            },
            {
              question: "❓ फसल में कीट लगने पर क्या करें?",
              answer: "👉 **दवाइयाँ** सेक्शन पर जाएं। अपनी फसल चुनें, और कीट/रोग के लक्षण के आधार पर अनुशंसित जैविक या रासायनिक दवाइयों और उनके उपयोग की विधि की जानकारी प्राप्त करें।",
            },
          ].map((faq, index) => (
            <div key={index} className="border-b pb-4">
              <h4 className="text-xl font-semibold text-gray-800">{faq.question}</h4>
              <p className="mt-2 text-gray-700">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
      
      {/* 📞 Call to Action (New Section) */}
      <section className="py-16 bg-green-700 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">जुड़ें स्मार्ट किसानों की कम्युनिटी से!</h2>
          <p className="text-xl mb-8">अपनी खेती से जुड़ी हर समस्या का समाधान पाएँ।</p>
          <Link
            to="/contact"
            className="bg-white text-green-700 px-8 py-3 rounded-full text-lg font-bold shadow-xl transition duration-300 hover:bg-gray-100 hover:scale-105"
          >
            हमसे संपर्क करें
          </Link>
        </div>
      </section>
    </div>
  );
}