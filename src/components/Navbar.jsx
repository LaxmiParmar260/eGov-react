import { useState } from 'react';

const navItems = [
  {
    label: 'About Us',
    dropdown: ['Our Story', 'Team', 'Careers'],
  },
  {
    label: 'Areas of work',
    dropdown: ['Health', 'Education', 'Governance'],
  },
  {
    label: 'Products & Solutions',
    dropdown: ['DIGIT', 'Services', 'Consulting'],
  },
  {
    label: 'Our Platform',
    dropdown: ['Architecture', 'Features'],
  },
  {
    label: 'Ecosystem',
    dropdown: ['Partners', 'Community'],
  },
  {
    label: 'Resources',
    dropdown: ['Blog', 'Docs', 'Case Studies'],
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-[#f7f7f7] shadow-sm sticky top-0 z-50 py-3">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex-shrink-0">
          <img
            src="/statics/EGO.png"
            alt="eGov Foundation Logo"
            className="h-10 object-contain"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          <div className="hidden flex-col leading-tight">
            <span className="text-[#f26522] font-black text-xl">e</span>
            <span className="text-[#0d3b6e] font-extrabold text-lg tracking-wide">Gov</span>
            <span className="text-gray-400 text-[0.55rem] tracking-widest font-medium">FOUNDATION</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <div key={item.label} className="relative group">
              <a
                href="#"
                className="nav-link-custom flex items-center gap-1 text-black"
              >
                {item.label}
                <i className="bi bi-chevron-down text-xs" />
              </a>

              {/* Dropdown */}
              <div className="absolute left-0 mt-2 w-48 bg-white shadow-md rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 border border-gray-200">
                {item.dropdown.map((subItem) => (
                  <a
                    key={subItem}
                    href="#"
                    className="block px-4 py-2 text-sm text-black hover:bg-gray-200"
                  >
                    {subItem}
                  </a>
                ))}
              </div>
            </div>
          ))}

          <a href="#" className="nav-link-custom text-lg text-black">
            <i className="bi bi-search" />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-[#1577bd] transition-all ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-[#1577bd] transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-[#1577bd] transition-all ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-4">
          {navItems.map((item) => (
            <a
              key={item.label}   // ✅ correct key
              href="#"
              className="flex items-center justify-between py-3 border-b border-gray-100 text-black font-medium text-sm"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}   {/* ✅ only string render */}
              <i className="bi bi-chevron-right text-xs text-[#1577bd]" />
            </a>
          ))}

          <a
            href="#"
            className="flex items-center gap-2 py-3 text-[#1577bd] font-medium text-sm"
          >
            <i className="bi bi-search" /> Search
          </a>
        </div>
      )}
    </nav>
  );
}
