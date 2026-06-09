import image27 from '../assets/image27.png';
import image28 from '../assets/image28.png';
import image29 from '../assets/image29.png';
import image30 from '../assets/image30.png';
import image31 from '../assets/image31.png';


const logos = [image27, image28, image29, image30, image31];

export default function LogoSection() {
  return (
    <section className="py-10 overflow-hidden">
      <div className="flex items-center justify-center gap-9 whitespace-nowrap flex-wrap">
        {logos.map((logo, index) => (
          <img
            key={`${logo}-${index}`}
            src={logo}
            alt={`Partner logo ${index + 1}`}
            className={`object-contain mx-4 ${index < 3 ? 'h-23 md:h-25' : 'h-10 md:h-12'}`}
          />
        ))}
      </div>
    </section>
  );
}