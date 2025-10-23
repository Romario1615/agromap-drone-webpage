'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-slate-900/95 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-emerald-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3 group">
              {/* Logo Icon - Drone */}
              <div className="relative">
                <svg className="w-10 h-10 text-emerald-400 group-hover:text-emerald-300 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L14 6H18L15 9L16 13L12 11L8 13L9 9L6 6H10L12 2Z" />
                  <circle cx="7" cy="17" r="2" />
                  <circle cx="17" cy="17" r="2" />
                  <path d="M12 11V15M7 15L12 13L17 15" strokeWidth="1" stroke="currentColor" fill="none" />
                </svg>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
              </div>
              {/* Brand Name */}
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white tracking-tight">AgroMap</span>
                <span className="text-[10px] text-emerald-400 font-medium tracking-widest uppercase">Drone Solutions</span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <Link href="/" className="px-4 py-2 text-gray-300 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-all font-medium text-sm">
              Inicio
            </Link>
            <Link href="/quienes-somos" className="px-4 py-2 text-gray-300 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-all font-medium text-sm">
              Nosotros
            </Link>
            <Link href="/servicios" className="px-4 py-2 text-gray-300 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-all font-medium text-sm">
              Servicios
            </Link>
            <Link href="/proyectos" className="px-4 py-2 text-gray-300 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-all font-medium text-sm">
              Proyectos
            </Link>
            <Link href="/contacto" className="ml-4 px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg hover:from-emerald-600 hover:to-emerald-700 transition-all font-semibold text-sm shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50">
              Contacto
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-emerald-400 focus:outline-none p-2"
            >
              <svg className="h-6 w-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-1 border-t border-slate-800 pt-4">
            <Link href="/" className="block px-4 py-3 text-gray-300 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-all font-medium">
              Inicio
            </Link>
            <Link href="/quienes-somos" className="block px-4 py-3 text-gray-300 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-all font-medium">
              Nosotros
            </Link>
            <Link href="/servicios" className="block px-4 py-3 text-gray-300 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-all font-medium">
              Servicios
            </Link>
            <Link href="/proyectos" className="block px-4 py-3 text-gray-300 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-all font-medium">
              Proyectos
            </Link>
            <Link href="/contacto" className="block mx-4 mt-2 px-4 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-center rounded-lg hover:from-emerald-600 hover:to-emerald-700 transition-all font-semibold shadow-lg">
              Contacto
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
