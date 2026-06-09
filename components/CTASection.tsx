import { ExternalLink } from 'lucide-react';

export default function CTASection() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary via-primary-dark to-primary">
      <div className="max-w-4xl mx-auto text-center text-white">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
          Ready to Experience Better Barangay Services?
        </h2>
        <p className="text-lg sm:text-xl text-white/90 mb-10 leading-relaxed">
          Sta. Mesa 587 Connect is a Progressive Web App — no download needed. Open it directly from your browser, anytime, anywhere.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://587-connect.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-3 bg-white text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <ExternalLink size={24} />
            <span>Use Now</span>
          </a>
        </div>
      </div>
    </section>
  );
}
