import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      alert(`Subscribed with: ${email}`);
      setEmail('');
    }
  };

  return (
    <>
      <footer className="bg-[#e6f3fb] py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="mb-4">
                <img
                  src="/statics/eGov.png"
                  alt="eGov"
                  className="h-10 object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="hidden flex-col leading-tight">
                  <span className="text-[#f26522] font-black text-2xl">e</span>
                  <span className="text-[#0d3b6e] font-extrabold text-xl">Gov</span>
                </div>
              </div>

              <p className="text-[#4b5c7a] text-sm leading-relaxed max-w-[280px] mb-6">
                Catalysing digital transformation to enable governments to deliver services locally.
              </p>

              <div className="flex gap-3">
                {[
                  { icon: 'bi-facebook', href: '#' },
                  { icon: 'bi-twitter-x', href: '#' },
                  { icon: 'bi-linkedin', href: '#' },
                  { icon: 'bi-youtube', href: '#' },
                ].map(({ icon, href }) => (
                  <a
                    key={icon}
                    href={href}
                    className="w-10 h-10 rounded-full border border-[#d5deea] text-[#1f2f50] flex items-center justify-center hover:-translate-y-1 hover:bg-[#1f4fa3] hover:text-white hover:border-[#1f4fa3] transition-all duration-300"
                  >
                    <i className={`bi ${icon}`} />
                  </a>
                ))}
              </div>
            </div>

            {/* Useful Links Col 1 */}
            <div>
              <h6 className="text-[#0e165d] font-black text-base uppercase tracking-wider mb-5">
                Useful Links
              </h6>
              <ul className="space-y-3">
                {['Home', 'Our Impact', 'DIGIT Sandbox'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[#2f3e5c] text-sm hover:text-[#1f4fa3] transition-colors block">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Useful Links Col 2 */}
            <div>
              <h6 className="text-[#0e165d] font-black text-base uppercase tracking-wider mb-5 opacity-0 select-none">
                &nbsp;
              </h6>
              <ul className="space-y-3">
                {['Our Model', 'Products', 'Contact Us'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[#2f3e5c] text-sm hover:text-[#1f4fa3] transition-colors block">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Subscribe */}
            <div>
              <h6 className="text-[#0e165d] font-black text-base uppercase tracking-wider mb-3">
                Subscribe Now
              </h6>
              <p className="text-[#4b5c7a] text-sm leading-relaxed mb-4">
                Receive latest updates of our monthly newsletter DOT in your inbox.
              </p>
              <form onSubmit={handleSubscribe} className="subscribe-form">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="subscribe-input"
                  placeholder="Enter Your Email"
                  required
                />
                <button type="submit" className="subscribe-btn">
                  <img
                    src="/statics/email_.png"
                    alt="Send"
                    className="w-5 h-5 object-contain invert"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <i className="bi bi-send-fill hidden text-white text-sm" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </footer>

      {/* Footer Bottom */}
      <div className="bg-[#1477bd] flex flex-wrap justify-around items-center gap-3 px-4 py-4">
        <p className="text-white text-sm mb-0">©2024, eGov. All Rights Reserved</p>
        <div className="flex gap-6">
          <a href="#" className="text-white text-sm hover:underline">Privacy Policy</a>
          <a href="#" className="text-white text-sm hover:underline">Terms and Conditions</a>
        </div>
      </div>
    </>
  );
}
