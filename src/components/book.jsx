import React from "react";

const BookingSteps = () => {
  const steps = [
    {
      title: "Choose Destination",
      desc: "Select your dream destination from our travel packages.",
      icon: "📍",
      color: "bg-yellow-500",
    },
    {
      title: "Make Payment",
      desc: "Securely complete your booking online.",
      icon: "💳",
      color: "bg-orange-500",
    },
    {
      title: "Reach Airport on Selected Date",
      desc: "Pack your bags and enjoy your journey.",
      icon: "✈️",
      color: "bg-cyan-600",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div>
          <p className="text-gray-500 font-medium mb-2">
            Easy and Fast
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-10">
            Book Your Next Trip <br />
            In 3 Easy Steps
          </h2>

          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-4">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${step.color}`}
                >
                  {step.icon}
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Card */}
        <div className="flex justify-center">
          <div className="bg-white shadow-xl rounded-3xl p-5 w-[350px]">
            <img
              src="https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff"
              alt="Greece"
              className="w-full h-48 object-cover rounded-2xl"
            />

            <h3 className="text-lg font-semibold mt-4">
              Trip To Greece
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              14-29 June | by Robbin
            </p>

            <div className="flex gap-3 mt-4 text-gray-500">
              <span>🌿</span>
              <span>🗺️</span>
              <span>✈️</span>
            </div>

            <div className="mt-6 flex justify-between items-center">
              <span className="text-gray-600">
                👥 24 people going
              </span>

              <button className="text-purple-600 text-xl">
                ♡
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default BookingSteps;