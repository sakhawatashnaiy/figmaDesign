import { NavLink } from 'react-router-dom';
import { useState } from 'react';
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [
    { label: 'Our story', to: '/our-story' },
    { label: 'Profician', to: '/profician' },
    { label: 'Self services', to: '/self-services' },
    { label: 'Benefits', to: '/benefits' },
    { label: 'Life at DMAC', to: '/life-at-dmac' },
  ];

  const linkClassName = ({ isActive }) =>
    `transition-colors hover:text-accent ${isActive ? 'text-accent' : ''}`;

  return (
    <nav className="bg-dark text-white shadow px-4 py-3 sm:px-6 lg:px-10">
      {/* Mobile Layout */}
      <div className="flex items-center justify-between w-full md:hidden">
        <span className="text-3xl font-bold tracking-[4px] text-white select-none uppercase font-montserrat">DMAC</span>
        <button
          className="p-2 rounded focus:outline-none focus:ring-2 focus:ring-accent"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </div>
      {/* Desktop Layout */}
      <div className="hidden md:flex items-center w-full md:gap-4 lg:gap-8">
        <span className="text-3xl font-bold tracking-[4px] text-white select-none uppercase font-montserrat md:mr-4 lg:mr-8">DMAC</span>
        <ul className="flex flex-row items-center gap-4 md:gap-6 text-base font-medium flex-1 justify-center">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} className={linkClassName}>
                {item.label === 'Life at DMAC' ? (
                  <>
                    Life at <span className="text-accent">DMAC</span>
                  </>
                ) : (
                  item.label
                )}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="flex flex-row items-center gap-2 md:gap-4 md:ml-4 lg:ml-8">
          <input
            type="search"
            placeholder="Search"
            className="w-40 rounded-md bg-white/10 px-3 py-2 text-sm text-white placeholder:text-white/60 outline-none ring-1 ring-white/20 focus:ring-2 focus:ring-accent"
          />
          <span className="whitespace-nowrap text-sm font-semibold md:text-lg">
            Muhmmad khalid
          </span>
        </div>
      </div>
      {/* Mobile Menu */}
      <div
        className={`flex-col md:hidden w-full ${menuOpen ? 'flex' : 'hidden'} mt-3`}
      >
        <ul className="flex flex-col items-start gap-2 text-base font-medium">
          {navItems.map((item) => (
            <li key={item.to} className="w-full">
              <NavLink to={item.to} className={linkClassName} onClick={() => setMenuOpen(false)}>
                {item.label === 'Life at DMAC' ? (
                  <>
                    Life at <span className="text-accent">DMAC</span>
                  </>
                ) : (
                  item.label
                )}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="flex flex-col w-full gap-2 mt-3 items-start">
          <input
            type="search"
            placeholder="Search"
            className="w-full rounded-md bg-white/10 px-3 py-2 text-sm text-white placeholder:text-white/60 outline-none ring-1 ring-white/20 focus:ring-2 focus:ring-accent"
          />
          <span className="whitespace-nowrap text-sm font-semibold">
            Muhmmad khalid
          </span>
        </div>
      </div>
    </nav>
  );
}
