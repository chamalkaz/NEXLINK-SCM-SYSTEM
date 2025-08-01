
import { Link } from "react-router-dom";
import { Computer, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-tech-blue text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Information */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Computer className="h-6 w-6 text-tech-accent" />
              <span className="font-bold text-xl text-white">Nexlink</span>
            </div>
            <p className="text-gray-300 mb-4">
              Your trusted partner for PC components and custom PC builds in Sri Lanka.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" className="text-white hover:text-tech-accent">
                <Facebook size={20} />
              </a>
              <a href="https://twitter.com" className="text-white hover:text-tech-accent">
                <Twitter size={20} />
              </a>
              <a href="https://instagram.com" className="text-white hover:text-tech-accent">
                <Instagram size={20} />
              </a>
              <a href="https://linkedin.com" className="text-white hover:text-tech-accent">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-tech-accent">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-tech-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-300 hover:text-tech-accent transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/build-pc" className="text-gray-300 hover:text-tech-accent transition-colors">
                  Build My PC
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-tech-accent transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-tech-accent transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-tech-accent">Product Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products?category=processors" className="text-gray-300 hover:text-tech-accent transition-colors">
                  Processors
                </Link>
              </li>
              <li>
                <Link to="/products?category=motherboards" className="text-gray-300 hover:text-tech-accent transition-colors">
                  Motherboards
                </Link>
              </li>
              <li>
                <Link to="/products?category=graphics-cards" className="text-gray-300 hover:text-tech-accent transition-colors">
                  Graphics Cards
                </Link>
              </li>
              <li>
                <Link to="/products?category=memory" className="text-gray-300 hover:text-tech-accent transition-colors">
                  Memory
                </Link>
              </li>
              <li>
                <Link to="/products?category=storage" className="text-gray-300 hover:text-tech-accent transition-colors">
                  Storage
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-tech-accent">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-tech-accent mt-1" />
                <span className="text-gray-300">123 Main Street, Colombo, Sri Lanka</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-tech-accent" />
                <span className="text-gray-300">077 803 2973</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-tech-accent" />
                <span className="text-gray-300">chamalkadila@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 pt-6 border-t border-tech-navy">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm">
              © {new Date().getFullYear()} Nexlink. All rights reserved.
            </p>
            <div className="mt-4 md:mt-0">
              <ul className="flex space-x-4 text-sm">
                <li>
                  <Link to="/privacy-policy" className="text-gray-300 hover:text-tech-accent transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms-of-service" className="text-gray-300 hover:text-tech-accent transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
