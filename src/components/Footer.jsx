    // File: src/components/Footer.jsx

    import { Mail, Phone, MapPin } from "lucide-react";
    import { Link } from "react-router-dom";

    export default function Footer() {
    return (
        <footer className="bg-green-800 text-white pt-10 pb-6 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            
            {/* About */}
            <div>
            <h3 className="text-xl font-semibold mb-4">किसानConnect</h3>
            <p className="text-sm">
                किसानConnect एक स्मार्ट खेती समाधान है जहां आप फसलों की जानकारी,
                दवाइयाँ, मंडी भाव और सरकारी योजनाओं के बारे में जान सकते हैं।
            </p>
            </div>

            {/* Quick Links */}
            <div>
            <h3 className="text-xl font-semibold mb-4">त्वरित लिंक</h3>
            <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-yellow-300">मुख्य पृष्ठ</Link></li>
                <li><Link to="/crop-guide" className="hover:text-yellow-300">फसल मार्गदर्शन</Link></li>
                <li><Link to="/crop-medicine" className="hover:text-yellow-300">दवाइयाँ</Link></li>
                <li><Link to="/yojana" className="hover:text-yellow-300">योजनाएं</Link></li>
                <li><Link to="/contact" className="hover:text-yellow-300">संपर्क करें</Link></li>
            </ul>
            </div>

            {/* Contact Info */}
            <div>
            <h3 className="text-xl font-semibold mb-4">संपर्क</h3>
            <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2"><Phone size={16} /> +91 9753740406</li>
                <li className="flex items-center gap-2"><Mail size={16} /> support@kisanconnect.in</li>
                <li className="flex items-center gap-2"><MapPin size={16} /> भारत, मध्य प्रदेश</li>
            </ul>
            </div>
        </div>

        {/* Bottom line */}
        <div className="mt-10 text-center text-sm border-t border-green-600 pt-4">
            © {new Date().getFullYear()} किसानConnect — सभी अधिकार सुरक्षित।
        </div>
        </footer>
    );
    }
