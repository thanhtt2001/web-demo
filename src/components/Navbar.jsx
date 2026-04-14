import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm py-3' : 'bg-transparent py-5'
    }`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-900 font-bold text-2xl">
          <div className="w-9 h-9 bg-primary-600 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
          </div>
          WebShopPro
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {['Trang chủ', 'Tính năng', 'Demo', 'Bảng giá', 'Liên hệ'].map((item) => (
            <a key={item} href="#" className="font-semibold text-slate-600 hover:text-primary-600 transition-colors">
              {item}
            </a>
          ))}
          <button className="px-6 py-2.5 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition-all active:scale-95">
            Bắt đầu ngay
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-slate-900" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 p-6 shadow-xl flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          {['Trang chủ', 'Tính năng', 'Demo', 'Bảng giá', 'Liên hệ'].map((item) => (
            <a key={item} href="#" className="font-semibold text-slate-600 text-lg py-2 border-b border-slate-50">
              {item}
            </a>
          ))}
          <button className="mt-4 px-6 py-4 bg-primary-600 text-white rounded-xl font-bold text-center">
            Bắt đầu ngay
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
