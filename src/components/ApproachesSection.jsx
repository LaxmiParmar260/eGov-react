import { useState } from 'react';

const tabs = ['Public Health', 'Public Finance', 'Local Governance', 'Water & Sanitation'];

const cardData = {
  'Public Health': [
    {
      stat: '210+',
      desc: 'cities LIVE with 10BedICU across India',
      img: '/statics/ICU-Equipment.G16.2k-1-3.png',
      bgClass: 'bg-[#4bb5cb]',
      imgClass: 'bottom-0 right-0 w-3/4',
    },
    {
      stat: '2 Bn',
      desc: 'COVID-19 vaccination certificates issued',
      img: '/statics/covid-vaccine-1.png',
      bgClass: 'bg-[#2396ff]',
      imgClass: 'bottom-0 right-0 w-3/4',
    },
  ],
  'Public Finance': [
    {
      stat: '500+',
      desc: 'ULBs using digital finance management',
      img: '/statics/ICU-Equipment.G16.2k-1-3.png',
      bgClass: 'bg-[#4bb5cb]',
      imgClass: 'bottom-0 right-0 w-3/4',
    },
    {
      stat: '₹2T+',
      desc: 'transactions processed digitally',
      img: '/statics/covid-vaccine-1.png',
      bgClass: 'bg-[#2396ff]',
      imgClass: 'bottom-0 right-0 w-3/4',
    },
  ],
  'Local Governance': [
    {
      stat: '300+',
      desc: 'cities with eGov-powered governance systems',
      img: '/statics/ICU-Equipment.G16.2k-1-3.png',
      bgClass: 'bg-[#4bb5cb]',
      imgClass: 'bottom-0 right-0 w-3/4',
    },
    {
      stat: '25+',
      desc: 'states using DIGIT platform',
      img: '/statics/covid-vaccine-1.png',
      bgClass: 'bg-[#2396ff]',
      imgClass: 'bottom-0 right-0 w-3/4',
    },
  ],
  'Water & Sanitation': [
    {
      stat: '150+',
      desc: 'municipalities with digital water management',
      img: '/statics/ICU-Equipment.G16.2k-1-3.png',
      bgClass: 'bg-[#4bb5cb]',
      imgClass: 'bottom-0 right-0 w-3/4',
    },
    {
      stat: '10M+',
      desc: 'households with improved sanitation tracking',
      img: '/statics/covid-vaccine-1.png',
      bgClass: 'bg-[#2396ff]',
      imgClass: 'bottom-0 right-0 w-3/4',
    },
  ],
};

export default function ApproachesSection() {
  const [activeTab, setActiveTab] = useState('Public Health');
  const cards = cardData[activeTab];

  return (
    <section className="relative z-10 -mt-24 pb-10 px-4">
      <div className="max-w-7xl mx-auto bg-[#f6f8fb] rounded-3xl p-6 md:p-8 shadow-2xl">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* LEFT */}
          <div className="lg:w-1/3">
            <p className="text-[#0e165d] text-3xl font-light mb-0">Big problems need</p>
            <h2 className="text-[#0e165d] text-5xl font-extrabold mb-6">bold approaches</h2>

            <div className="flex flex-col gap-3">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`approach-tab text-left ${activeTab === tab ? 'active' : ''}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Cards */}
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4">
            {cards.map((card, i) => (
              <div
                key={i}
                className={`approach-card text-white ${card.bgClass}`}
              >
                <div className="relative z-10">
                  <h3 className="text-5xl font-extrabold mb-2">{card.stat}</h3>
                  <p className="text-sm max-w-[200px] leading-relaxed text-[#0e165d] mb-4">
                    {card.desc}
                  </p>
                  <button className="bg-white text-[#0e165d] text-xs rounded-full px-4 py-1.5 font-medium">
                    Read More
                  </button>
                </div>
                <img
                  src={card.img}
                  alt=""
                  className={`absolute ${card.imgClass}`}
                  onError={(e) => (e.target.style.display = 'none')}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
