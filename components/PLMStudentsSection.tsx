import Image from 'next/image';

export default function PLMStudentsSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-background-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Built by PLM Students
          </h2>
          <p className="text-lg text-gray-600">
            Innovation meets community service through technology
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Side - Logos */}
            <div className="bg-gradient-to-br from-primary to-primary-dark p-12 flex flex-col items-center justify-center space-y-8">
              <div className="flex items-center gap-6 flex-wrap justify-center">
                <div className="relative w-32 h-32 bg-white rounded-2xl p-4 shadow-xl">
                  <Image
                    src="/Sources/plm-logo.png"
                    alt="PLM Logo"
                    fill
                    className="object-contain p-2"
                  />
                </div>
                <div className="relative w-32 h-32 bg-white rounded-2xl p-4 shadow-xl">
                  <Image
                    src="/Sources/CISTM-LOGO.jpg"
                    alt="CISTM Logo"
                    fill
                    className="object-contain p-2"
                  />
                </div>
              </div>
              <div className="text-center text-white space-y-2">
                <h3 className="text-2xl font-bold">Pamantasan ng Lungsod ng Maynila</h3>
                <p className="text-white/90 text-lg">College of Information Systems and Technology Management</p>
                <p className="text-white/80">BSCS 3-3 | A.Y. 2025-2026</p>
              </div>
            </div>

            {/* Right Side - Description */}
            <div className="p-12 flex flex-col justify-center">
              <div className="space-y-6">
                <div className="h-1 w-16 bg-accent"></div>
                <p className="text-gray-700 leading-relaxed text-lg">
                  Developed by PLM CISTM students, <span className="font-semibold text-primary">Sta. Mesa 587 Connect</span> bridges 
                  the gap between citizens and local government.
                </p>
                <p className="text-gray-700 leading-relaxed text-lg">
                  This centralized digital platform promotes transparency and empowerment, placing essential public services 
                  and information directly into the hands of residents.
                </p>
                <div className="pt-6 mt-6 border-t border-gray-200">
                  <p className="text-lg font-semibold text-primary mb-3">
                  Development Team - Jack of All Scripts
                  </p>
                  <p className="text-gray-600">
                  Aliswag • Camacho • Del Rosario • Iwag
                  </p>
                </div>
                </div>
              </div>
              </div>
            </div>
            </div>
          </section>
          );
        }
