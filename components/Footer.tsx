import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Branding Section */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative w-14 h-14">
                <Image
                  src="/Sources/brgy-logo.png"
                  alt="Barangay 587 Logo"
                  fill
                  className="object-contain drop-shadow-lg"
                />
              </div>
              <span className="font-bold text-xl">Sta. Mesa 587 Connect</span>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              The official information management system of Barangay 587, Sta. Mesa, Manila. 
              Bringing government services closer to you.
            </p>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <p>
                  Magsaysay Boulevard, near Santol Street Extension,<br />
                  Barangay 587, Sta. Mesa, Manila
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="flex-shrink-0" />
                <p>(+63) 995 4646 748</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="flex-shrink-0" />
                <p>abs.brgy587@gmail.com</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="flex-shrink-0" />
                <p>
                  <a href="mailto:danielcamacho0416@gmail.com" className="hover:text-accent transition-colors duration-200">
                    danielcamacho0416@gmail.com
                  </a>{' '}
                  <span className="text-white/50">(Developer)</span>
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link href="#home" className="hover:text-accent transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#features" className="hover:text-accent transition-colors duration-200">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#about" className="hover:text-accent transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <a 
                  href="https://www.facebook.com/groups/730803465607410" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors duration-200"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a 
                  href="mailto:abs.brgy587@gmail.com"
                  className="hover:text-accent transition-colors duration-200"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-8 pt-6 text-center text-sm text-white/70">
          <p>&copy; {new Date().getFullYear()} Barangay 587, Sta. Mesa, Manila. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
