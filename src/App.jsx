import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import CropGuide from "./pages/CropGuide";
import CropMedicine from "./pages/CropMedicine";
import Contact from "./pages/Contact";
import MedicineDetail from "./pages/MedicineDetail";
import KrishiGyaan from "./pages/KrishiGyaan";
import KrishiFaqCategory from "./pages/KrishiFaqCategory";
import Yojana from "./pages/Yojana";
// import MausamSalah from "./pages/MausamSalah";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
// import Weather from "./components/Weather";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/crop-guide" element={<CropGuide />} />
            <Route path="/crop-medicine" element={<CropMedicine />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/medicine/:crop" element={<MedicineDetail />} />
            <Route path="/krishi-gyaan" element={<KrishiGyaan />} />
            <Route path="/krishi-faq/:category" element={<KrishiFaqCategory />} />
             <Route path="/yojana" element={<Yojana />} />
            {/* <Route path="/mausam-salah" element={<MausamSalah />} /> */}
            {/* <Route path="/weather" element={<Weather />} /> */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
