import { FaLocationArrow } from "react-icons/fa";

const destinations = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5",
    title: "Rome, Italy",
    price: "$5.42k",
    days: "10 Days Trip",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
    title: "London, UK",
    price: "$4.2k",
    days: "12 Days Trip",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963",
    title: "Full Europe",
    price: "$15k",
    days: "28 Days Trip",
  },
];

export default function DestinationCard() {
  return (
    <section className="py-16 px-4">
      <div className="text-center mb-12">
        <p className="text-gray-500 font-medium">Top Selling</p>
        <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mt-2">
          Top Destinations
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-8">
        {destinations.map((item) => (
          <div
            key={item.id}
            className="w-[300px] bg-white rounded-3xl shadow-lg overflow-hidden hover:-translate-y-2 transition duration-300"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-72 object-cover"
            />

            <div className="p-5">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium text-gray-700">
                  {item.title}
                </h3>
                <span className="text-gray-600">{item.price}</span>
              </div>

              <div className="flex items-center gap-2 text-gray-500">
                <FaLocationArrow size={14} />
                <span>{item.days}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}