// src/components/Header.jsx

import { NavLink } from 'react-router-dom';

export default function Header({ onOpenSettings }) {
  // Функція для визначення активного класу
  const getNavClass = ({ isActive }) => isActive ? "nav-link-active" : "nav-link";

  return (
    <header className="w-full h-auto md:h-fill bg-graphite-very-light flex flex-col md:flex-row justify-between items-center px-4 lg:px-48 py-4 md:py-6 gap-4 md:gap-0 shadow-md">
      <div className="flex items-center gap-2">
        <svg className="w-6 h-6 md:w-8 md:h-8 text-graphite-dark-blue shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"></path>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
        </svg>
        <span className="text-lg md:text-[24px] font-bold text-graphite-dark-blue leading-tight text-center">
            Smart Parking Control
        </span>
      </div>
      
      <nav className="flex items-center gap-8 font-medium">
        <NavLink to="/" className={getNavClass}>Statistics</NavLink>
        <NavLink to="/map" className={getNavClass}>Parking Map</NavLink>
        <NavLink to="/about" className={getNavClass}>About us</NavLink>
        
        <button onClick={onOpenSettings} className="nav-link font-medium cursor-pointer" title="Settings">
            <svg className="w-6 h-6 text-mint-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
        </button>
      </nav>
    </header>
  );
}