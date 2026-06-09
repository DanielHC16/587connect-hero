'use client';

import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { useState, useEffect } from 'react';

const screenshots = [
  { src: '/Sources/slide-1.jpg', alt: 'App Screenshot 1' },
  { src: '/Sources/slide-2.jpg', alt: 'App Screenshot 2' },
  { src: '/Sources/slide-3.jpg', alt: 'App Screenshot 3' },
  { src: '/Sources/slide-4.jpg', alt: 'App Screenshot 4' },
  { src: '/Sources/slide-5.jpg', alt: 'App Screenshot 5' },
  { src: '/Sources/slide-6.jpg', alt: 'App Screenshot 6' },
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % screenshots.length);
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center justify-between">
          {/* Left: Phone Mockup */}
          <div className="relative flex-shrink-0 order-2 lg:order-1">
            <div className="relative w-[260px] sm:w-[280px]">
              {/* Phone Frame Shadow */}
              <div className="absolute inset-0 bg-primary/5 rounded-[3rem] blur-2xl"></div>
              
              {/* Realistic Phone Frame */}
              <div className="relative">
                {/* Phone Body */}
                <div className="relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-[2.5rem] p-1.5 shadow-2xl">
                  {/* Screen Bezel */}
                  <div className="relative bg-black rounded-[2.2rem] p-2">
                    {/* Top Notch */}
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-28 h-5 bg-black rounded-b-2xl z-10"></div>
                    
                    {/* Screen Content */}
                    <div className="relative bg-white rounded-[1.8rem] overflow-hidden">
                      <div className="relative flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                        {screenshots.map((screenshot, index) => (
                          <div key={screenshot.src} className="min-w-full">
                            <Image
                              src={screenshot.src}
                              alt={screenshot.alt}
                              width={280}
                              height={580}
                              className="w-full h-auto"
                              priority={index === 0}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Power Button */}
                <div className="absolute right-0 top-28 w-0.5 h-12 bg-gray-700 rounded-l-sm"></div>
                
                {/* Volume Buttons */}
                <div className="absolute left-0 top-24 w-0.5 h-10 bg-gray-700 rounded-r-sm"></div>
                <div className="absolute left-0 top-36 w-0.5 h-10 bg-gray-700 rounded-r-sm"></div>
              </div>
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="flex-1 space-y-5 order-1 lg:order-2 w-full lg:w-auto">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Built for good governance, designed for <span className="text-primary">Sta. Mesa residents.</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              Sta. Mesa 587 Connect is the official mobile application developed in partnership with Barangay 587 to bring public services closer to every resident.
            </p>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              Designed as a digital gateway to the barangay, the app empowers citizens through accessible information, timely updates, and seamless navigation of barangay services.
            </p>
            
            {/* Feature List */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start space-x-3">
                <div className="mt-1">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                </div>
                <p className="text-gray-700">Request barangay documents and certificates online,</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="mt-1">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                </div>
                <p className="text-gray-700">Browse the latest barangay news and official updates all in one place,</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="mt-1">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                </div>
                <p className="text-gray-700">Track your document requests and issue reports in real-time; and,</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="mt-1">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                </div>
                <p className="text-gray-700">Report community issues directly from your phone</p>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 pt-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://587-connect.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  <ExternalLink size={20} />
                  <span>Use Now</span>
                </a>
              </div>
              <p className="text-xs text-gray-500">
                A dedicated admin panel for barangay staff is also available for managing services and records.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
