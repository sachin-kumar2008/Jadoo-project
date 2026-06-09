import HeroSection from './components/Hero'
import './App.css'
import JadooNavbar from './components/Navbar'

import SectionHeader from "./components/category";
import WeatherCard from './components/icon';
import DestinationCard from "./components/DestinationCard";
import Book from './components/book';
import TestimonialSlider from './components/TestimonialSlider';
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import LogoSection from './components/Logo';
import SubscribeSection from './components/SubscribeSection';
import Footer from "./components/Footer";
import cardImg1 from './assets/Group48.png';
import cardImg2 from './assets/image1.png';
import cardImg3 from './assets/image2.png';
import image27 from './assets/image3.png';
import cardImg4 from './assets/image30.png';
  

function App() {
  const cards = [
    {
      title: "Calculated Weather",
      description: "Plan your trip with reliable weather updates before you leave.",
      img: cardImg1,
    },
    {
      img: cardImg2,
      title: "Best Flights",
      description: "Engrossed listening. Park gate sell they west hard for the.",
    },
    {
      img: cardImg3,
      title: "Local Events",
      description: "Barton vanity itself do in it. Preferd to men it engrossed listening. .",
    },
    {
      img: cardImg4,
      title: "Customization",
      description: "We deliver outsourced aviation services for military customers.",
    },
  ];

  return (
    <>
      <JadooNavbar />
      <HeroSection />
      <SectionHeader />

      <div className="mt-20 flex flex-wrap justify-center gap-6">
        {cards.map((card) => (
          <WeatherCard
          img={card.img}
            key={card.title}
            title={card.title}
            description={card.description}
          />
        ))}
      </div>
      <DestinationCard />
      <Book />
      <TestimonialSlider />
      <LogoSection />
      <SubscribeSection />
      <Footer />
    </>
  );
}

export default App
