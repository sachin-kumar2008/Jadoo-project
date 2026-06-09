import { FiMail, FiSend } from "react-icons/fi";

export default function SubscribeSection() {
  return (
    <section className="px-4 py-20">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-[#f5f3fb] px-6 py-16 shadow-sm md:px-12 lg:px-16">
        <div className="absolute right-6 top-6 h-20 w-20 rounded-full border border-white/60" />
        <div className="absolute bottom-4 left-4 h-14 w-14 rounded-full bg-[#ff8a65]/10" />

        <h2 className="mx-auto mb-10 max-w-3xl text-center text-2xl font-semibold leading-relaxed text-[#5E6282] md:text-4xl">
          Subscribe to get information, latest news and other interesting offers about Jadoo
        </h2>

        <form className="mx-auto flex flex-col items-center justify-center gap-4 md:flex-row">
          <label className="flex w-full items-center rounded-xl bg-white px-5 py-4 shadow-sm md:w-[420px]">
            <FiMail size={18} className="mr-3 text-gray-400" />
            <input
              type="email"
              placeholder="Your email"
              className="w-full border-none bg-transparent text-sm outline-none"
            />
          </label>

          <button className="flex items-center justify-center gap-2 rounded-xl bg-[#FF8A65] px-8 py-4 font-medium text-white transition hover:bg-[#ff7950]">
            <FiSend size={16} />
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}