import { useEffect, useRef } from "react";

export default function SustainingSection() {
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
    <section className="bg-[#f8fafc] py-16 px-4 mb-12">
      <div
        ref={sectionRef}
        className="max-w-7xl mx-auto text-center"
      >

        {/* TOP TEXT */}
        <p className="reveal text-[#0e165d] text-xl font-light mb-1">
          20 years of reimagining for citizens and
        </p>

        <h1 className="reveal text-4xl md:text-5xl font-extrabold text-[#133c7a] mb-6">
          <span className="headline-wrap">
            <img src="/statics/animate-bg1t.png" className="brush-img" alt="" />
            sustaining change
          </span>
        </h1>

        <p className="reveal text-[#4a4a6a] text-sm md:text-base leading-relaxed max-w-2xl mx-auto mt-4">
          Technology is powerful, but it only becomes one of the pivots when it comes to enhancing the
          quality of life for every citizen. To have sustainable impact in scale, the collective energy
          of local networks to solve local problems needs to be tapped. We. Our partners & networks
          bring this collective energy to life. The ecosystem allows us and cities to test ideas and
          amplify their efforts. For 20 years, we've been turning small steps into lasting, meaningful
          change so that no citizen is left behind.
        </p>

        {/* STORY CARDS */}
        <div className="flex flex-wrap justify-center gap-6 mt-10">
          {[
            { src: '/statics/thumb-1.jpg', alt: 'Story 1' },
            { src: '/statics/thumb-2.png', alt: 'Story 2' },
          ].map((item, i) => (
            <div
              key={i}
              className="reveal rounded-xl overflow-hidden shadow-md hover:-translate-y-1.5 transition-transform duration-300 max-w-xs w-full"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-auto object-cover"
                onError={(e) => {
                  e.target.src = `https://placehold.co/400x250/e6f3fb/1577bd?text=Story+${i + 1}`;
                }}
              />
            </div>
          ))}
        </div>

        {/* BUTTON */}
        <div className="mt-8 reveal">
          <a
            href="#"
            className="border border-[#0e165d] text-[#0e165d] rounded-full px-6 py-2.5 font-medium text-sm hover:bg-[#eaf2ff] transition-colors inline-block"
          >
            About Us
          </a>
        </div>

      </div>
    </section>
  );
}