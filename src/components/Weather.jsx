import { useEffect, useState } from "react";

export default function Weather() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [city, setCity] = useState("");
  const [useManual, setUseManual] = useState(false);

  const fetchByCoords = async (lat, lon) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${import.meta.env.VITE_WEATHER_API_KEY}`
      );
      const data = await res.json();
      setWeather(data);
      setError("");
    } catch (err) {
      setError("नेटवर्क त्रुटि");
    } finally {
      setLoading(false);
    }
  };

  const fetchByCity = async (cityName) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${import.meta.env.VITE_WEATHER_API_KEY}`
      );
      const data = await res.json();

      if (res.ok) {
        setWeather(data);
        setError("");
      } else {
        setError("शहर नहीं मिला।");
        setWeather(null);
      }
    } catch {
      setError("नेटवर्क त्रुटि");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!useManual && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          fetchByCoords(pos.coords.latitude, pos.coords.longitude);
        },
        (err) => {
          console.log("Location blocked: " + err.message);
          setUseManual(true); // fallback on error
        }
      );
    } else {
      setUseManual(true);
    }
  }, [useManual]);

  return (
    <div className="max-w-xl mx-auto py-10 px-4 text-center">
      <h1 className="text-3xl font-bold text-green-700 mb-4">🌤 मौसम जानकारी</h1>

      {useManual && (
        <div className="mb-6">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="अपना शहर दर्ज करें (जैसे Jaipur)"
            className="p-2 border rounded w-full mb-2"
          />
          <button
            onClick={() => fetchByCity(city)}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            मौसम देखें
          </button>
        </div>
      )}

      {loading && <p>⏳ जानकारी लोड हो रही है...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {weather && (
        <div className="bg-blue-50 rounded-xl shadow p-6 space-y-4 mt-4">
          <h2 className="text-xl font-semibold">
            {weather.name}, {weather.sys.country}
          </h2>
          <p>🌡 तापमान: {weather.main.temp}°C</p>
          <p>💧 नमी: {weather.main.humidity}%</p>
          <p>🌬 हवा: {weather.wind.speed} m/s</p>
          <p>☁️ स्थिति: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}
