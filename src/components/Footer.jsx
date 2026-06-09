import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">

          <div>
            <h2 className="text-5xl font-bold text-[#181E4B]">
              Jadoo.
            </h2>

            <p className="mt-4 text-gray-500 text-sm leading-6">
              Book your trip in minute, get full
              Control for much longer.
            </p>
          </div>

        
          <div>
            <h3 className="font-semibold text-xl mb-5">
              Company
            </h3>

            <ul className="space-y-3 text-gray-500">
              <li>About</li>
              <li>Careers</li>
              <li>Mobile</li>
            </ul>
          </div>


          <div>
            <h3 className="font-semibold text-xl mb-5">
              Contact
            </h3>

            <ul className="space-y-3 text-gray-500">
              <li>Help/FAQ</li>
              <li>Press</li>
              <li>Affiliates</li>
            </ul>
          </div>

          {/* More */}
          <div>
            <h3 className="font-semibold text-xl mb-5">
              More
            </h3>

            <ul className="space-y-3 text-gray-500">
              <li>Airlinefees</li>
              <li>Airline</li>
              <li>Low fare tips</li>
            </ul>
          </div>

          
          <div>
            <div className="flex gap-4 mb-6">

              <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center">
                <FaFacebookF />
              </div>

              <div className="w-10 h-10 rounded-full -bg-gradient-to-r from-pink-500 via-orange-400 to-purple-500 text-white shadow-md flex items-center justify-center">
                <FaInstagram />
              </div>

              <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center">
                <FaTwitter />
              </div>

            </div>

            <h4 className="text-gray-500 text-lg mb-4">
              Discover our app
            </h4>

            <div className="flex gap-3">
              <img
            
                alt="Google Play"
                className="h-12"
              />

              <img
        
                alt="App Store"
                className="h-12"
              />
            </div>
          </div>
        </div>

        <p className="text-center text-gray-500 mt-16">
          All rights reserved@jadoo.co
        </p>
      </div>
    </footer>
  );
}