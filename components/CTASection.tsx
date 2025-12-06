import { Smartphone } from 'lucide-react';

export default function CTASection() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary via-primary-dark to-primary">
      <div className="max-w-4xl mx-auto text-center text-white">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
          Ready to Experience Better Barangay Services?
        </h2>
        <p className="text-lg sm:text-xl text-white/90 mb-10 leading-relaxed">
          Join thousands of residents already using Sta. Mesa 587 Connect for faster, easier access to barangay services.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="flex items-center justify-center space-x-3 bg-white text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl">
            <Smartphone size={24} />
            <span>Download Now</span>
          </button>
          <button className="flex items-center justify-center space-x-3 bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-primary transition-all duration-200">
            <span>Learn More</span>
          </button>
        </div>
      </div>
    </section>
  );
}
