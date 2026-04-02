import { useEffect, useRef } from "react";

const supporters = [
  { src: '/statics/Group-20708-1.png', alt: 'Supporter 1' },
  { src: '/statics/sup-4.png', alt: 'Supporter 2' },
  { src: '/statics/sup-3.png', alt: 'Supporter 3' },
  { src: '/statics/sup-2.png', alt: 'Supporter 4' },
  { src: '/statics/sup-1.png', alt: 'Supporter 5' },
];

export default function SupportersSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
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
    <section className="bg-white py-12 px-4">
      <div ref={sectionRef} className="max-w-7xl mx-auto">

        <h2 className="reveal text-3xl md:text-4xl font-bold text-[#0a1d53] mb-16">
          <span className="text-[#7b8aa6] font-normal">Our</span> Supporters
        </h2>

        <div className="flex flex-wrap justify-around items-center gap-2">
          {supporters.map((s, i) => (
            <div key={i} className="reveal flex-shrink-0">
              <img
                src={s.src}
                alt={s.alt}
                className="h-[60px] md:h-[80px] lg:h-[130px] w-auto object-contain"
                onError={(e) => {
                  e.target.src = `https://placehold.co/160x80/f8fafc/7b8aa6?text=Partner+${i + 1}`;
                  e.target.className = 'h-[90px] object-contain opacity-50';
                }}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}