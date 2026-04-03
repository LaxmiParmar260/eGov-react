import { useState } from 'react';

export default function TopBar() {
  const [langOpen, setLangOpen] = useState(false);

  return (
    <div className="bg-[#e6f3fb] py-1.5 px-4">
      <div className="max-w-7xl mx-auto flex justify-end items-center gap-6">
        <a href="#" className="topbar-link">Events</a>
        <a href="#" className="topbar-link">Contact us</a>

        {/* Language Dropdown */}
        <div className="relative">
          <button
            onClick={() => setLangOpen(!langOpen)}
            className="flex items-center gap-1.5 text-[#1577bd] font-semibold text-sm bg-[#f0f9ff] px-3 py-1 rounded"
          >
            <img src="/statics/ENG.avif" width="20" height="15" alt="EN" className="object-cover" />
            ENG
            <i className="bi bi-chevron-down text-xs" />
          </button>
          {/* {langOpen && (
            <div className="absolute right-0 top-full mt-1 bg-white shadow-lg rounded-lg py-1 z-999 min-w-[100px]">
              <a href="#" className="block px-4 py-2 text-sm text-[#1577bd] hover:bg-[#e6f4ff]">ENG</a>
              <a href="#" className="block px-4 py-2 text-sm text-[#1577bd] hover:bg-[#e6f4ff]">हिंदी</a>
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
}
