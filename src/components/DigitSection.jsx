import { useEffect, useRef } from "react";

export default function DigitSection() {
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
    <section className="bg-[#02194f] py-16 md:py-10 lg:py-10 px-4 overflow-visible">
      <div
        ref={sectionRef}
        className="max-w-7xl mx-auto relative"
      >
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

          {/* LEFT TEXT */}
          <div className="flex-1 text-white">

            {/* LOGO (bigger) */}
            <div className="mb-6 reveal">
              <img
                src="/statics/digit-n.png"
                alt="DIGIT"
                className="h-12 md:h-14 lg:h-20 object-contain"
              />
            </div>

            <p className="reveal text-white text-2xl md:text-3xl font-light mb-2">
              Our open source
            </p>

            <h2 className="reveal text-white text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              technology-for-good<br />platform
            </h2>

            <p className="reveal text-white/70 text-sm md:text-base leading-relaxed max-w-md mb-8">
              DIGIT – is an open digital infrastructure for governments, startups and
              financial institutions to build and deploy citizen-centric solutions using
              trusted and interoperable building blocks that can be used as-is by
              solutions in multiple use cases.
            </p>

            <a
              href="#"
              className="reveal inline-block bg-white text-[#0d3b6e] font-semibold rounded-full px-6 py-2.5 text-sm hover:bg-[#f26522] hover:text-white transition-all duration-300"
            >
              Explore the platform
            </a>
          </div>

          {/* RIGHT IMAGE (overlay + bigger) */}
          <div className="flex-1 relative flex justify-center lg:justify-end">

            <img
              src="/statics/DIGIT-Image-Only.png"
         className="
  reveal
  absolute
  right-0
  bottom-0
  lg:top-[-400px]
  h-[350px] 
  md:h-[450px] 
  lg:h-[550px] 
  xl:h-[800px]
  w-auto
  object-contain
"
            />

          </div>
        </div>
      </div>
    </section>
  );
}