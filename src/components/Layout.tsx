import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, ChevronRight, HeartHandshake } from 'lucide-react';
import { useState } from 'react';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Головна', path: '/' },
    { name: 'Про нас', path: '/about' },
    { name: 'Проєкти та Аналітика', path: '/projects' },
    { name: 'Новини', path: '/news' },
    { name: 'Архів', path: '/archive' },
    { name: 'Контакти', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      {/* Top Bar */}
      <div className="bg-slate-900 text-slate-300 py-2 px-4 sm:px-6 lg:px-8 text-xs flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <span className="hidden sm:inline">Діємо з 2001 року в Україні</span>
        </div>
        <div className="flex items-center space-x-4">
          <button className="hover:text-white transition-colors">УКР</button>
          <button className="hover:text-white transition-colors">ENG</button>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative h-12 w-auto flex items-center">
                <img 
                  src="/logo-osg-en.png" 
                  alt="FOS Logo" 
                  className="h-full w-auto object-contain" 
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                  }} 
                />
                <div className="hidden flex items-center space-x-2">
                  <div className="w-10 h-10 bg-slate-900 rounded flex items-center justify-center text-white font-mono font-bold text-xl border border-slate-700">
                    FOS/
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-lg leading-tight text-slate-900 uppercase tracking-tighter">Відкрите</span>
                    <span className="font-medium text-sm leading-tight text-slate-500 uppercase tracking-widest">Суспільство</span>
                  </div>
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8 items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-indigo-600 ${
                    location.pathname === link.path ? 'text-indigo-600' : 'text-slate-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/projects"
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center"
              >
                <HeartHandshake className="w-4 h-4 mr-2" />
                Програма Feel Again
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-slate-600 hover:text-slate-900"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-3 py-3 rounded-md text-base font-medium ${
                      location.pathname === link.path
                        ? 'bg-indigo-50 text-indigo-600'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-indigo-600'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  to="/projects"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mt-4 block w-full text-center bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-3 rounded-lg text-base font-medium transition-colors"
                >
                  Програма Feel Again
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center space-x-3 mb-4">
                <div className="relative h-10 w-auto flex items-center">
                  <img 
                    src="/logo-osg-en.png" 
                    alt="FOS Logo" 
                    className="h-full w-auto object-contain brightness-0 invert opacity-90" 
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling?.classList.remove('hidden');
                    }} 
                  />
                  <div className="hidden flex items-center space-x-2">
                    <div className="w-8 h-8 bg-slate-800 rounded flex items-center justify-center text-white font-mono font-bold text-sm border border-slate-700">
                      FOS/
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-base leading-tight text-white uppercase tracking-tighter">Відкрите</span>
                      <span className="font-medium text-xs leading-tight text-slate-400 uppercase tracking-widest">Суспільство</span>
                    </div>
                  </div>
                </div>
              </Link>
              <p className="text-sm leading-relaxed max-w-md mb-6">
                Фундація «Відкрите суспільство» — це незалежний аналітичний центр. Ми працюємо над просуванням цінностей відкритого суспільства через вплив на формування порядку денного державної політики, антикорупцією.
              </p>
              <div className="flex space-x-4">
                {/* Social placeholders */}
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-500 transition-colors cursor-pointer">
                  <span className="sr-only">Facebook</span>
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" /></svg>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-500 transition-colors cursor-pointer">
                  <span className="sr-only">Twitter</span>
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Напрямки</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/projects" className="hover:text-white transition-colors flex items-center"><ChevronRight className="w-3 h-3 mr-1" /> MHPSS & Feel Again</Link></li>
                <li><Link to="/projects" className="hover:text-white transition-colors flex items-center"><ChevronRight className="w-3 h-3 mr-1" /> Антикорупція</Link></li>
                <li><Link to="/projects" className="hover:text-white transition-colors flex items-center"><ChevronRight className="w-3 h-3 mr-1" /> Євроінтеграція</Link></li>
                <li><Link to="/projects" className="hover:text-white transition-colors flex items-center"><ChevronRight className="w-3 h-3 mr-1" /> Відкрите довкілля</Link></li>
                <li><Link to="/projects" className="hover:text-white transition-colors flex items-center"><ChevronRight className="w-3 h-3 mr-1" /> Публічні фінанси</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Контакти</h3>
              <ul className="space-y-2 text-sm">
                <li>Україна, Київ</li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Зворотній зв'язок</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-800 text-xs flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} Фундація «Відкрите суспільство». Всі права захищено.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Link to="/privacy" className="hover:text-white transition-colors">Політика конфіденційності</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Умови використання</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
