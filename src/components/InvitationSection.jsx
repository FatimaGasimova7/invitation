import { useEffect, useState } from "react";

// ⚠️ index.html <head> içinə əlavə et (hələ əlavə etməmisənsə):
// <link href="https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cinzel:wght@300;400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&display=swap" rel="stylesheet" />

const WEDDING_DATE = new Date("2025-04-16T00:00:00");

const useCountdown = () => {
  const [time, setTime] = useState({ days: "00", hours: "00", minutes: "00", seconds: "00" });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const diff = WEDDING_DATE - now;

      if (diff <= 0) {
        setTime({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      const pad = (n) => String(Math.floor(n)).padStart(2, "0");
      setTime({
        days:    pad(diff / (1000 * 60 * 60 * 24)),
        hours:   pad((diff / (1000 * 60 * 60)) % 24),
        minutes: pad((diff / (1000 * 60)) % 60),
        seconds: pad((diff / 1000) % 60),
      });
    };

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return time;
};

const CountdownItem = ({ value, label }) => (
  <div className="flex flex-col items-center gap-1">
    <span
      className="text-4xl sm:text-5xl md:text-6xl font-light text-[#2c2418] tracking-wider"
      style={{ fontFamily: "'Cinzel', serif" }}
    >
      {value}
    </span>
    <span
      className="text-[9px] tracking-[0.35em] uppercase text-[#b8a898] font-light"
      style={{ fontFamily: "'Cinzel', serif" }}
    >
      {label}
    </span>
  </div>
);

const InvitationSection = () => {
  const { days, hours, minutes, seconds } = useCountdown();

  return (
    <section
      id="next-section"
      className="w-full min-h-screen flex flex-col items-center justify-center py-24 px-6"
      style={{ backgroundColor: "#FBFAF9" }}
    >
      {/* TOP DIVIDER */}
      <div className="w-px h-16 mb-14" style={{ backgroundColor: "#c9a96e" }} />

      {/* MAIN TEXT — Azerbaijani */}
      <p
        className="text-center text-[#3d3028] max-w-xl leading-relaxed mb-4"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(18px, 2.8vw, 24px)",
          fontStyle: "italic",
          fontWeight: 300,
        }}
      >
        Sevgi ilə yazılan hekayəmizin ən gözəl səhifəsinə
        <br />
        sizi də dəvət edirik
      </p>

      {/* SUBTEXT — English */}
      <p
        className="text-center text-[#a09080] max-w-md leading-relaxed mb-16"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(13px, 1.8vw, 16px)",
          fontWeight: 300,
        }}
      >
        We invite you to the most beautiful page of our story written with love
      </p>

      {/* DATE */}
      <p
        className="mb-3 leading-none"
        style={{
          fontFamily: "'Pinyon Script', cursive",
          fontSize: "clamp(60px, 10vw, 96px)",
          color: "#c9a96e",
        }}
      >
        16 Aprel
      </p>

      {/* LOCATION */}
      <p
        className="tracking-[0.35em] uppercase text-[#a09080] mb-16 text-center"
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: "clamp(9px, 1.2vw, 11px)",
          fontWeight: 300,
        }}
      >
        Qız Toyu &nbsp;•&nbsp; Xatimə Şadlıq Sarayı
      </p>

      {/* COUNTDOWN */}
      <div className="flex items-start gap-8 sm:gap-12 md:gap-16 mb-16">
        <CountdownItem value={days}    label="Gün"     />
        <div className="text-[#c9a96e] text-3xl font-light mt-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>·</div>
        <CountdownItem value={hours}   label="Saat"    />
        <div className="text-[#c9a96e] text-3xl font-light mt-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>·</div>
        <CountdownItem value={minutes} label="Dəqiqə"  />
        <div className="text-[#c9a96e] text-3xl font-light mt-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>·</div>
        <CountdownItem value={seconds} label="Saniyə"  />
      </div>

      {/* BOTTOM DIVIDER */}
      <div className="w-px h-16" style={{ backgroundColor: "#c9a96e" }} />
    </section>
  );
};

export default InvitationSection;
