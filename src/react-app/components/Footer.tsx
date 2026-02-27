import { Link } from "react-router";
import { Recycle, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Recycle className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white" style={{ fontFamily: "Poppins, sans-serif" }}>
                Book<span className="text-primary">My</span>Junk
              </span>
            </Link>
            <p className="text-gray-400 mb-6">
              India's leading e-waste disposal service. We provide free doorstep e-waste collection 
              and eco-friendly recycling solutions across 100+ cities.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-lg flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-lg flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-lg flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-lg flex items-center justify-center transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-lg flex items-center justify-center transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Our Services</a></li>
              <li><a href="#schedule" className="hover:text-primary transition-colors">Schedule Pickup</a></li>
              <li><Link to="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
              <li><a href="#faq" className="hover:text-primary transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
              Services
            </h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-primary transition-colors">E-Waste Pickup</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Corporate Solutions</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">IT Asset Disposal</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Data Destruction</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Bulk Collection</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <div>+91 98765 43210</div>
                  <div className="text-sm text-gray-500">Mon-Sat, 9am-6pm</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary mt-0.5" />
                <div>info@bookmyjunk.com</div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  Mumbai, Delhi, Bangalore,<br />
                  Hyderabad & 100+ cities
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-500">
              © {new Date().getFullYear()} BookMyJunk. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-500 hover:text-primary transition-colors">Refund Policy</a>
            </div>
          </div>
        </div>
      </div>

      {/* SEO Keywords Section (hidden) */}
      <div className="sr-only">
        E-waste disposal services in India, e-waste recycling near me, electronic waste pickup service, 
        how to recycle old electronics, doorstep e-waste collection, e-waste management solutions, 
        best e-waste recycler in Mumbai, best e-waste recycler in Delhi, free e-waste pickup service
      </div>
    </footer>
  );
}
