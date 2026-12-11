import { motion } from 'motion/react';
import { FileText, Download, History, ChevronRight } from 'lucide-react';

export default function Archive() {
  const annualReports = [
    { year: 2025, title: 'Річний звіт 2025', file: '#' },
    { year: 2024, title: 'Річний звіт 2024', file: '#' },
    { year: 2023, title: 'Річний звіт 2023', file: '#' },
    { year: 2022, title: 'Річний звіт 2022', file: '#' },
    { year: 2021, title: 'Річний звіт 2021', file: '#' },
    { year: 2020, title: 'Річний звіт 2020', file: '#' },
  ];

  const archiveCategories = [
    { title: 'Парламент', count: 124 },
    { title: 'Уряд', count: 86 },
    { title: 'Антикорупція', count: 215 },
    { title: 'Публічні фінанси', count: 142 },
    { title: 'Євроінтеграція', count: 98 },
    { title: 'Енергобезпека', count: 64 },
    { title: 'Довкілля', count: 77 },
    { title: 'Ефективне врядування', count: 112 },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-slate-900 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            Архів та Звіти
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 max-w-2xl mx-auto text-xl text-slate-300"
          >
            Повний архів публічної діяльності, аналітичних звітів та результатів моніторингу з 2001 року.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content: Reports */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
              <FileText className="mr-3 text-indigo-600" /> Річні звіти
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {annualReports.map((report) => (
                <motion.div 
                  key={report.year}
                  whileHover={{ y: -5 }}
                  className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between group"
                >
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center mr-4 group-hover:bg-indigo-50 transition-colors">
                      <FileText className="text-slate-400 group-hover:text-indigo-600 transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{report.title}</h3>
                      <p className="text-xs text-slate-500">PDF • 2.4 MB</p>
                    </div>
                  </div>
                  <a 
                    href={report.file}
                    className="p-2 rounded-full bg-slate-50 text-slate-400 hover:bg-indigo-600 hover:text-white transition-all"
                  >
                    <Download className="w-5 h-5" />
                  </a>
                </motion.div>
              ))}
            </div>

            <div className="mt-16">
              <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
                <History className="mr-3 text-indigo-600" /> Архів публікацій
              </h2>
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="p-8 text-center">
                  <p className="text-slate-500 mb-4 italic">Тут доцільно розмістити повний перелік архівних публікацій за категоріями та роками.</p>
                  <button className="text-indigo-600 font-medium hover:text-indigo-700 flex items-center mx-auto">
                    Завантажити повний архів <ChevronRight className="ml-1 w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar: Categories */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-slate-200 p-8 sticky top-24">
              <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-tighter">Категорії архіву</h3>
              <ul className="space-y-4">
                {archiveCategories.map((cat) => (
                  <li key={cat.title} className="flex justify-between items-center text-sm border-b border-slate-50 pb-2 last:border-0">
                    <span className="text-slate-600 hover:text-indigo-600 cursor-pointer transition-colors">{cat.title}</span>
                    <span className="font-mono text-slate-400">{cat.count}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-12 p-6 bg-slate-900 rounded-xl text-white">
                <h4 className="font-bold mb-2">Потрібна допомога?</h4>
                <p className="text-xs text-slate-400 mb-4 leading-relaxed">Якщо ви не знайшли потрібний звіт або публікацію, будь ласка, зв'яжіться з нами.</p>
                <button className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-xs font-bold transition-colors">
                  Надіслати запит
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
