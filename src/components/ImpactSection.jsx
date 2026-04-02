import { useEffect, useRef } from "react";

export default function ImpactSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll(".reveal").forEach((item, index) => {
            item.style.transitionDelay = `${index * 0.15}s`;
            item.classList.add("visible");
          });
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="impact-section flex flex-col justify-between py-12 md:py-16 lg:py-20">

      <div className="impact-overlay" />

      <div
        ref={sectionRef}
        className="impact-content max-w-7xl mx-auto w-full flex flex-col justify-between h-full min-h-[500px] md:min-h-[600px] mb-20 md:mb-32 lg:mb-40 gap-10 md:gap-14 px-4"
      >

        {/* TOP */}
        <div className="flex flex-col md:flex-row justify-between items-start text-white gap-6 md:gap-10">

          {/* BIG NUMBER */}
          <h2 className="reveal text-4xl sm:text-5xl md:text-6xl lg:text-[100px] font-light tracking-tight leading-none">
            1,000,000,100+
          </h2>

          {/* RIGHT TEXT */}
          <p className="reveal text-xs sm:text-sm md:text-base max-w-xs leading-relaxed opacity-90 md:mt-6">
            Citizens availing public services through eGov's Digital Public Goods (DPG)
          </p>

        </div>

        {/* BOTTOM STATS */}
        <div className="flex flex-col sm:flex-row gap-10 sm:gap-20 md:gap-40 lg:gap-60 text-white pb-10 md:pb-16 lg:pb-20 pt-6 md:pt-10 pl-2 md:ml-10 lg:ml-20">

          <div className="reveal">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-light mb-2">
              1.1 Billion+
            </h3>
            <p className="text-xs sm:text-sm opacity-75 leading-relaxed">
              Public services delivered
            </p>
          </div>

          <div className="reveal">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-light mb-2">
              50+ partners
            </h3>
            <p className="text-xs sm:text-sm opacity-75 leading-relaxed">
              From technology,<br />governments and NGOs
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}