import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    id: 1,
    name: "Mike Taylor",
    role: "Lahore, Pakistan",
    image: "https://i.pravatar.cc/100?img=1",
    text: "On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next.",
  },
  {
    id: 2,
    name: "Chris Thomas",
    role: "CEO of Red Button",
    image: "https://i.pravatar.cc/100?img=2",
    text: "Of believed diverted no. Looking for a modern and reliable solution.",
  },
];
export default function TestimonialSlider() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div>
          <p className="uppercase text-sm font-semibold tracking-widest text-gray-500">
            Testimonials
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
            What People Say <br /> About Us.
          </h2>
        </div>

        {/* Right Slider */}
        <div className="relative">
          <Swiper
            modules={[Pagination, Autoplay]}
            autoplay={{ delay: 4000 }}
            pagination={{ clickable: true }}
            loop
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="relative">
                  {/* Back Card */}
                  <div className="absolute top-8 left-8 w-full h-full bg-white border rounded-3xl shadow-sm z-0" />

                  {/* Main Card */}
                  <div className="relative z-10 bg-white rounded-3xl shadow-xl p-8">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-full absolute -top-7 left-8 border-4 border-white"
                    />

                    <p className="text-gray-500 mt-6 leading-7">
                      "{item.text}"
                    </p>

                    <div className="mt-8">
                      <h4 className="font-semibold text-lg text-slate-900">
                        {item.name}
                      </h4>
                      <p className="text-gray-500 text-sm">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}