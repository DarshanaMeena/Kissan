
import { useEffect, useState } from "react";
import axios from "axios";

export default function Mosam() {
  const [city, setCity] = useState("Jaipur");
  const [weatherData, setWeatherData] = useState(null);
  const [audio, setAudio] = useState(null);

  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  const getWeather = async () => {
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=hi`
      );
      setWeatherData(res.data);
    } catch (err) {
      alert("मौसम जानकारी प्राप्त नहीं हो सकी। शहर का नाम जाँचें।");
    }
  };

  const speak = (text) => {
    if (audio) audio.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "hi-IN";
    utterance.rate = 0.95;
    speechSynthesis.speak(utterance);
    setAudio(speechSynthesis);
  };

  const stopSpeech = () => {
    if (audio) audio.cancel();
  };

  useEffect(() => {
    getWeather();
  }, []);

  const getSuggestions = () => {
    if (!weatherData) return "";
    const { main, wind, weather } = weatherData;
    let suggestion = "";

    if (weather[0].main === "Rain") {
      suggestion += "☔ आज बारिश हो सकती है, खेत में दवा छिड़काव टालें। ";
    } else {
      suggestion += "🌤️ आज बारिश नहीं होगी, दवा या सिंचाई कर सकते हैं। ";
    }

    if (main.humidity > 80) {
      suggestion += "नमी अधिक है, कीट रोगों की संभावना है। ";
    }

    if (main.temp > 35) {
      suggestion += "गर्मी अधिक है, दोपहर में काम से बचें। ";
    }

    if (wind.speed > 20) {
      suggestion += "तेज़ हवा चल रही है, स्प्रे सावधानी से करें।";
    }

    return suggestion;
  };

  return (
    <div className="min-h-screen px-4 py-8 bg-gradient-to-b from-blue-50 to-green-100 text-gray-800">
      <h1 className="text-3xl font-bold text-center text-green-800 mb-6">🌦 आज का मौसम</h1>

      <div className="flex justify-center mb-4">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="शहर का नाम दर्ज करें"
          className="border border-green-400 rounded-l px-4 py-2 focus:outline-none"
        />
        <button
          onClick={getWeather}
          className="bg-green-500 hover:bg-green-600 text-white px-4 rounded-r"
        >
          देखें
        </button>
      </div>

      {weatherData && (
        <div className="max-w-xl mx-auto bg-white rounded-xl shadow-md p-6 space-y-4">
          <div className="text-xl font-semibold text-center">📍 {weatherData.name}</div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>🌡️ तापमान: {weatherData.main.temp}°C</div>
            <div>💧 नमी: {weatherData.main.humidity}%</div>
            <div>🌬️ हवा की गति: {weatherData.wind.speed} किमी/घंटा</div>
            <div>🌥️ स्थिति: {weatherData.weather[0].description}</div>
          </div>

          <div className="bg-yellow-100 border-l-4 border-yellow-500 p-3 mt-4 text-sm rounded">
            <strong>🧠 किसान सुझाव:</strong> {getSuggestions()}
          </div>

          <div className="flex justify-center gap-4 mt-4">
            <button
              onClick={() => speak(getSuggestions())}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded"
            >
              🔊 सुनें
            </button>
            <button
              onClick={stopSpeech}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
            >
              ⏹️ बंद करें
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
