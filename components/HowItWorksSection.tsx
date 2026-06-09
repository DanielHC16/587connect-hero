import Image from 'next/image';

export default function HowItWorksSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Get Started in Three Simple Steps
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Quick and easy setup to access barangay services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Step 1 */}
          <div className="text-center">
            <div className="relative inline-block mb-8">
              <div className="w-48 h-96 mx-auto bg-gray-900 rounded-[2rem] p-2 shadow-2xl">
                <div className="bg-white rounded-[1.5rem] overflow-hidden h-full">
                  <Image
                    src="/Sources/Register.png"
                    alt="Create Account"
                    width={200}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                1
              </div>
            </div>
            <h3 className="text-xl font-bold text-primary mb-3">Create Account</h3>
            <p className="text-gray-700">
              Sign up with your basic information and barangay address
            </p>
          </div>

          {/* Step 2 */}
          <div className="text-center">
            <div className="relative inline-block mb-8">
              <div className="w-48 h-96 mx-auto bg-gray-900 rounded-[2rem] p-2 shadow-2xl">
                <div className="bg-white rounded-[1.5rem] overflow-hidden h-full">
                  <Image
                    src="/Sources/Sign In.png"
                    alt="Sign In"
                    width={200}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                2
              </div>
            </div>
            <h3 className="text-xl font-bold text-primary mb-3">Verify & Sign In</h3>
            <p className="text-gray-700">
              Complete verification and log in to your account
            </p>
          </div>

          {/* Step 3 */}
          <div className="text-center">
            <div className="relative inline-block mb-8">
              <div className="w-48 h-96 mx-auto bg-gray-900 rounded-[2rem] p-2 shadow-2xl">
                <div className="bg-white rounded-[1.5rem] overflow-hidden h-full">
                  <Image
                    src="/Sources/access-services.jpg"
                    alt="Access Services"
                    width={200}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-accent rounded-full flex items-center justify-center text-gray-900 font-bold text-xl shadow-lg">
                3
              </div>
            </div>
            <h3 className="text-xl font-bold text-primary mb-3">Access Services</h3>
            <p className="text-gray-700">
              Request documents, report issues, and receive updates
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
