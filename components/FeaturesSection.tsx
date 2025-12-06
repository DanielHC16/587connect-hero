import { FileText, AlertTriangle, Bell } from 'lucide-react';

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4">
            What can you do with Sta. Mesa 587 Connect?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Access essential barangay services anytime, anywhere
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Documents */}
          <div className="bg-background-secondary rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-primary">
            <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mb-6">
              <FileText size={32} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-4">
              Request Certificates
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Get Barangay Clearance, Indigency, and more without walking to the hall. Track your request in real-time.
            </p>
          </div>

          {/* Card 2: Reports */}
          <div className="bg-background-secondary rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-secondary">
            <div className="w-16 h-16 bg-secondary rounded-xl flex items-center justify-center mb-6">
              <AlertTriangle size={32} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-4">
              Report Issues
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Snap a photo of uncollected garbage or broken lights and track the solution from start to finish.
            </p>
          </div>

          {/* Card 3: Updates */}
          <div className="bg-background-secondary rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-accent">
            <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mb-6">
              <Bell size={32} className="text-gray-900" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-4">
              Real-time Alerts
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Receive targeted announcements for students, voters, and residents. Never miss important updates.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
