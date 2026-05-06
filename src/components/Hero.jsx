import { useEffect, useRef } from "react";

const Hero = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((e) => console.log("Video xətası:", e));
    }
  }, []);

  const handleScroll = () => {
    const nextSection = document.getElementById("next-section");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-screen h-screen overflow-hidden">

      {/* VIDEO */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src={`${process.env.PUBLIC_URL}/wedding.mp4`} type="video/mp4" />
      </video>

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/30 z-10" />

      {/* CONTENT */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white text-center px-4">

        <p className="font-cinzel text-[11px] tracking-[0.45em] uppercase text-white/80 font-light mb-5">
          WEDDING DAY
        </p>

        <h1 className="font-script text-[72px] sm:text-[90px] md:text-[110px] lg:text-[120px] leading-none text-white">
          Madina
        </h1>

        <span className="font-cormorant text-2xl md:text-3xl italic font-light text-white/85 my-2">
          &amp;
        </span>

        <h2 className="font-script text-[72px] sm:text-[90px] md:text-[110px] lg:text-[120px] leading-none text-white">
          Abdullah
        </h2>

      </div>

      {/* SCROLL INDICATOR */}
      <button
        onClick={handleScroll}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer group bg-transparent border-none outline-none hover:opacity-70 hover:scale-105 transition-all duration-300"
      >
        <p className="font-cinzel text-[9px] tracking-[0.4em] uppercase text-white/55 group-hover:text-white/80 transition-colors duration-300">
          AŞAĞI SÜRÜŞDÜRÜN
        </p>
        <svg
          width="16"
          height="10"
          viewBox="0 0 16 10"
          fill="none"
          className="animate-bounce"
        >
          <path
            d="M1 1L8 8L15 1"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.55"
          />
        </svg>
      </button>

    </section>
  );
};

export default Hero;
