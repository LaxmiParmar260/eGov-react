import { useEffect, useRef } from 'react';

export default function HeroSection() {
  const textRef = useRef(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.reveal').forEach((item, index) => {
            item.style.transitionDelay = `${index * 0.15}s`;
            item.classList.add('visible');
          });
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-[#fafafa] pt-6 lg:pt-10 pb-10 min-h-[85vh] flex items-center">
      <div className="max-w-7xl mx-auto px-3 lg:px-2">
        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8">

          {/* LEFT TEXT */}
          <div ref={textRef} className="flex-1 lg:pr-4">

            <p className="reveal text-[#0E165D] text-[28px] md:text-[36px] lg:text-[52px] font-light leading-[1.2] mb-3">
              20 years of digital transformation in public service delivery
            </p>

            <h1 className="reveal text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#133c7a] leading-tight mb-4">
              <span className="headline-wrap">
                <img src="/statics/animate-bg1t.png" className="brush-img" alt="" />
                It's possible.
              </span>
            </h1>

            <p className="reveal text-[#5b6b8c] text-[14px] md:text-[16px] font-medium leading-relaxed max-w-xl mb-7">
              Catalysts. Ecosystem enablers. Problem Solvers. At eGov, we're driven
              by the power of open digital infrastructure and ecosystems to enable
              governments deliver accessible, inclusive and transparent services to
              every citizen.
            </p>

            <div className="reveal flex flex-wrap gap-4">
              <a href="#" className="btn-primary-custom">Our Approach</a>
              <a href="#" className="btn-outline-custom">Our Impact</a>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex-1 relative flex justify-center">
            <img
              src="/statics/people1.png"
              alt="Citizens"
              className="
               w-[100%] 
               lg:w-[150%] 
               max-w-none 
               object-contain 
               -translate-x-[2%] 
               lg:-translate-x-[8%]
               "
            />
          </div>

        </div>
      </div>
    </section>
  );
}