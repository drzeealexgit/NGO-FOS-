import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Globe2, Leaf, HeartPulse, FileText, Users, Building2, Lightbulb } from 'lucide-react';

export default function Home() {
  const stats = [
    { label: 'Років досвіду', value: '25+' },
    { label: 'Реалізованих проєктів', value: '50+' },
    { label: 'Аналітичних звітів', value: '100+' },
    { label: 'Партнерів', value: '30+' },
  ];

  const focusAreas = [
    { icon: <HeartPulse className="w-6 h-6 text-emerald-500" />, title: 'MHPSS & Feel Again', desc: 'Цифрова інтеграційна інфраструктура для формалізації та розвитку приватної практики MHPSS.' },
    { icon: <ShieldCheck className="w-6 h-6 text-indigo-500" />, title: 'Антикорупція', desc: 'Моніторинг виконання антикорупційної стратегії, аналіз декларацій та моніторинг публічних закупівель.' },
    { icon: <Globe2 className="w-6 h-6 text-blue-500" />, title: 'Євроінтеграція', desc: 'Моніторинг виконання Угоди про асоціацію та аналіз відповідності законодавства стандартам ЄС.' },
    { icon: <Leaf className="w-6 h-6 text-green-500" />, title: 'Довкілля', desc: 'Моніторинг екологічної політики, відкриття екологічних даних та контроль якості довкілля.' },
    { icon: <Building2 className="w-6 h-6 text-slate-500" />, title: 'Публічні фінанси', desc: 'Аналіз бюджетного процесу, моніторинг використання публічних коштів та бюджетна адвокація.' },
    { icon: <Lightbulb className="w-6 h-6 text-amber-500" />, title: 'Енергобезпека', desc: 'Аналіз енергетичного сектору, моніторинг якості палива та реформування енергетичних ринків.' },
  ];

  const news = [
    {
      id: 756,
      date: '15 Березня 2026',
      category: 'MHPSS',
      title: 'Оголошено партнерство між Фундацією «Відкрите суспільство» та Feel Again',
      desc: 'Для посилення підтримки психічного здоров’я в Україні ми розпочинаємо співпрацю з сучасною технологічною програмою.',
      link: '/news/756'
    },
    {
      id: 722,
      date: 'Лютий 2026',
      category: 'Парламент',
      title: 'Експерти ВРУ ознайомились з проблемними питаннями імплементації актів права ЄС',
      desc: 'Обговорення викликів у сфері державної допомоги та відповідності законодавства стандартам Євросоюзу.',
      link: '/news/722'
    },
    {
      id: 724,
      date: 'Січень 2026',
      category: 'Аналітика',
      title: 'Пільги для електромобілів. Які з них відповідають законодавству ЄС?',
      desc: 'Аналіз податкових та митних преференцій у контексті європейської інтеграції України.',
      link: '/news/724'
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80" 
            alt="Digital Governance and Infrastructure" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-900/40"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-24 pb-32 lg:pt-32 lg:pb-40">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-sm font-medium mb-6 border border-indigo-500/30">
              <span className="flex h-2 w-2 rounded-full bg-indigo-400 mr-2"></span>
              Діємо з 2001 року
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
              Аналітика, реформи та <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-400">ментальний добробут</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
              Фундація «Відкрите суспільство» — це незалежний аналітичний центр. Ми працюємо над просуванням цінностей відкритого суспільства через вплив на формування порядку денного державної політики, антикорупцією. Суспільство стає відкритим, коли з ментальним добробутом все гаразд.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/projects" 
                className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/20"
              >
                Наші проєкти
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link 
                to="/news/756" 
                className="inline-flex justify-center items-center px-6 py-3 border border-slate-600 text-base font-medium rounded-lg text-white bg-slate-800/50 hover:bg-slate-800 transition-colors backdrop-blur-sm"
              >
                <HeartPulse className="mr-2 w-5 h-5 text-emerald-400" />
                Програма Feel Again
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-0 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-0">
          <div className="grid grid-cols-2 lg:grid-cols-4 border-x border-slate-200">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center py-12 border-r border-slate-200 last:border-r-0"
              >
                <div className="text-3xl md:text-4xl font-mono font-bold text-slate-900 mb-2">{stat.value}</div>
                <div className="text-xs font-mono font-medium text-slate-500 uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* New Focus: Feel Again */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-10 lg:p-16 flex flex-col justify-center">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-sm font-semibold mb-6 w-max">
                  Новий напрямок
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  Цифрова інфраструктура MHPSS: Feel Again
                </h2>
                <p className="text-slate-600 mb-8 text-lg leading-relaxed">
                  <strong>Feel Again</strong> — це цифрова інтеграційна інфраструктура для формалізації та розвитку приватної практики MHPSS. Ми переконані: суспільство стає справді відкритим лише тоді, коли з ментальним добробутом його громадян все гаразд. Саме тому ми поєднуємо експертний аналіз із розбудовою цифрової інфраструктури ментального здоров'я.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center mt-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    </div>
                    <span className="ml-3 text-slate-700">Відстеження кожної трансакції до результату</span>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center mt-1">
                      <Users className="w-3 h-3 text-emerald-600" />
                    </div>
                    <span className="ml-3 text-slate-700">Позбавлення від адмін. навантаження та дублювання</span>
                  </li>
                </ul>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/projects" className="inline-flex items-center px-6 py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors">
                    Дізнатися більше <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                  <a href="https://feelagain.me" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-6 py-3 border border-emerald-600 text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-colors">
                    feelagain.me <Globe2 className="ml-2 w-4 h-4" />
                  </a>
                </div>
              </div>
              <div className="relative h-64 lg:h-auto bg-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80" 
                  alt="Digital Health Infrastructure" 
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent lg:hidden"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section className="py-20 bg-white border-b border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-6 uppercase tracking-tight">Наші дослідження</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Фундація постійно проводить глибокий аналіз державної політики та соціальних процесів. Наше останнє дослідження фокусується на перетині цифрової трансформації та суспільного добробуту.
              </p>
              <Link to="/archive" className="inline-flex items-center text-indigo-600 font-bold hover:text-indigo-700 transition-colors">
                Переглянути всі дослідження <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative group cursor-zoom-in"
            >
              <div className="absolute -inset-4 bg-indigo-500/5 rounded-3xl blur-2xl group-hover:bg-indigo-500/10 transition-all duration-500"></div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200"
              >
                <img 
                  src="/фундація.jpg" 
                  alt="Research Visualization" 
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors duration-300"></div>
              </motion.div>
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-mono font-bold text-slate-900 shadow-sm border border-slate-200 opacity-0 group-hover:opacity-100 transition-opacity">
                HOVER TO ZOOM
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-0">
          <div className="text-center max-w-3xl mx-auto mb-16 px-4">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 uppercase tracking-tight">Напрямки діяльності</h2>
            <p className="text-lg text-slate-600">
              Ми здійснюємо аналіз політики, моніторинг реформ та адвокацію змін у ключових секторах розвитку України.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200">
            {focusAreas.map((area, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white p-10 border-r border-b border-slate-200 hover:bg-slate-50 transition-all group"
              >
                <div className="w-12 h-12 rounded bg-slate-900 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  {area.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 uppercase tracking-tighter">{area.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {area.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Останні новини</h2>
              <p className="text-slate-600">Події, аналітика та анонси Фундації</p>
            </div>
            <Link to="/news" className="hidden sm:flex items-center text-indigo-600 font-medium hover:text-indigo-700 transition-colors">
              Всі новини <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
              >
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono font-bold text-slate-900 uppercase tracking-widest bg-slate-100 px-2 py-1 border border-slate-200">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 flex items-center uppercase tracking-widest">
                      {item.date}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3 line-clamp-3 hover:text-indigo-600 transition-colors">
                    <Link to={item.link}>{item.title}</Link>
                  </h3>
                  <p className="text-slate-600 text-sm mb-6 line-clamp-3 flex-grow">
                    {item.desc}
                  </p>
                  <Link to={item.link} className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center mt-auto">
                    Читати далі <ArrowRight className="ml-1 w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 sm:hidden">
            <Link to="/news" className="flex justify-center items-center w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-indigo-600 font-medium hover:bg-slate-50 transition-colors">
              Всі новини <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
