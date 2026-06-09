import weatherImg from "../assets/Group48.png";

const WeatherCard = ({ title, description, alt = "Weather", img }) => {
  return (
    <div className="w-64 rounded-xl bg-white p-6 text-center shadow-md">
      <img
        src={img || weatherImg}
        alt={alt}
        className="mx-auto h-24 w-24 object-contain"
      />

      <h3 className="mt-4 text-xl font-bold text-slate-800">{title}</h3>

      <p className="mt-2 text-sm text-gray-500">{description}</p>
    </div>
  );
};

export default WeatherCard;