const medicines = [
  {
    crop: "गेहूं",
    disease: "रतुआ रोग",
    explanation: "यह पत्तियों पर काले भूरे रंग के धब्बे बना देता है जिससे उत्पादन कम हो सकता है।",
    medicine: "Propiconazole 25% EC",
    image: "/images/wheat.webp",
    details: {
      usage: "1 मिली प्रति लीटर पानी में मिलाकर छिड़काव करें।",
      benefit: "फसल पर काले धब्बों से बचाव और उपज में वृद्धि।",
      img: "/images/wheat-spray.jpeg",
    },
  },
  {
    crop: "धान",
    disease: "ब्लास्ट रोग",
    explanation: "पत्तियों और दानों पर सफेद भूरे धब्बे बनते हैं जिससे पौधा सूख सकता है।",
    medicine: "Tricyclazole 75% WP",
    image: "/images/rice.jpeg",
    details: {
      usage: "6 ग्राम प्रति लीटर पानी में मिलाकर छिड़काव करें।",
      benefit: "पत्तियों की सुरक्षा और दानों की गुणवत्ता बढ़ती है।",
      img: "/images/rice-spray.webp",
    },
  },
  {
    crop: "चना",
    disease: "सूखा जड़ रोग",
    explanation: "पौधा पीला पड़ता है और ऊपर से सूखने लगता है।",
    medicine: "Carbendazim 50% WP",
    image: "/images/chana.jpeg",
    details: {
      usage: "2 ग्राम प्रति लीटर पानी में मिलाकर जड़ों के पास डालें।",
      benefit: "पौधा मजबूत होता है और जड़ें स्वस्थ रहती हैं।",
      img: "/images/chana-root.jpeg",
    },
  },
  {
    crop: "मक्का",
    disease: "झुलसा रोग",
    explanation: "पत्तियों के किनारे से सूखना शुरू होता है और फसल बर्बाद हो सकती है।",
    medicine: "Zineb 75% WP",
    image: "/images/maize.jpeg",
    details: {
      usage: "2.5 ग्राम प्रति लीटर पानी में मिलाकर छिड़काव करें।",
      benefit: "पत्तियों को झुलसा से बचाता है और उत्पादन सुरक्षित रहता है।",
      img: "/images/maize-spray.jpeg",
    },
  },
  {
    crop: "मूंगफली",
    disease: "टिक्का रोग",
    explanation: "पत्तियों पर गहरे धब्बे बनते हैं और पत्ते झड़ जाते हैं।",
    medicine: "Chlorothalonil 75% WP",
    image: "/images/peanut.jpeg",
    details: {
      usage: "2.5 ग्राम प्रति लीटर पानी में छिड़काव करें।",
      benefit: "पत्तियों को हरा बनाए रखता है और फसल स्वस्थ रहती है।",
      img: "/images/peanut-spray.jpeg",
    },
  },
  {
    crop: "कपास",
    disease: "लाल सुंडी (कीट)",
    explanation: "फूलों में छेद कर के कीड़ा अंदर से खाता है, जिससे बॉल नहीं बनती।",
    medicine: "Emamectin Benzoate 5% SG",
    image: "/images/cotton.jpeg",
    details: {
      usage: "0.5 ग्राम प्रति लीटर पानी में मिलाकर छिड़काव करें।",
      benefit: "कीट नियंत्रण से उत्पादन में वृद्धि होती है।",
      img: "/images/cotton-spray.jpeg",
    },
  },
  {
    crop: "अरहर",
    disease: "जड़ गलन रोग",
    explanation: "पौधा नीचे से गलने लगता है और सूख जाता है।",
    medicine: "Thiram 75% WP",
    image: "/images/arhar.jpeg",
    details: {
      usage: "2 ग्राम प्रति लीटर पानी में मिलाकर जड़ क्षेत्र में दें।",
      benefit: "जड़ें सड़ी नहीं और पौधा लंबे समय तक जीवित रहता है।",
      img: "/images/arhar-root.jpeg",
    },
  },
  {
    crop: "सरसों",
    disease: "सफेद झुलसा रोग",
    explanation: "पत्तियों पर सफेद गोल धब्बे बनते हैं और फसल कमजोर हो जाती है।",
    medicine: "Mancozeb 75% WP",
    image: "/images/mustard.jpeg",
    details: {
      usage: "2.5 ग्राम प्रति लीटर पानी में मिलाकर छिड़काव करें।",
      benefit: "पत्तियां हरी रहती हैं और उत्पादन बढ़ता है।",
      img: "/images/mustard-spray.jpeg",
    },
  },
  {
    crop: "सोयाबीन",
    disease: "झुलसा रोग",
    explanation: "पत्तियां काली हो जाती हैं और समय से पहले झड़ जाती हैं।",
    medicine: "Mancozeb + Carbendazim",
    image: "/images/soybean.jpeg",
    details: {
      usage: "2.5 ग्राम प्रति लीटर पानी में छिड़काव करें।",
      benefit: "पत्तियों को झुलसा से बचाता है और फसल की गुणवत्ता बनी रहती है।",
      img: "/images/soybean-spray.jpeg",
    },
  },
];

export default medicines;
