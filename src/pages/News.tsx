import { motion } from 'motion/react';
import { Calendar, ArrowRight, Tag } from 'lucide-react';

export default function News() {
  const newsItems = [
    {
      id: 756,
      date: '15 Березня 2026',
      category: 'MHPSS',
      title: 'Оголошено партнерство між Фундацією «Відкрите суспільство» та Feel Again для посилення підтримки психічного здоров’я в Україні',
      desc: 'Фундація "Відкрите суспільство" розпочинає стратегічне партнерство з технологічною програмою Feel Again. Ця співпраця спрямована на надання сучасної психосоціальної підтримки (MHPSS) вразливим групам населення, використовуючи доказові методики та інноваційні технології.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 722,
      date: 'Лютий 2026',
      category: 'Парламент',
      title: 'Експерти ВРУ ознайомились з проблемними питаннями імплементації актів права ЄС у сфері державної допомоги',
      desc: 'Обговорення викликів у сфері державної допомоги та відповідності законодавства стандартам Євросоюзу.',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 724,
      date: 'Січень 2026',
      category: 'Аналітика',
      title: 'Пільги для електромобілів. Які з них відповідають законодавству ЄС?',
      desc: 'Аналіз податкових та митних преференцій у контексті європейської інтеграції України.',
      image: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 549,
      date: 'Грудень 2025',
      category: 'Євроінтеграція',
      title: 'Експерти перевірятимуть відповідність законопроектів Ради європейському законодавству',
      desc: 'Запуск нової ініціативи з моніторингу законодавчих актів на відповідність стандартам ЄС.',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 747,
      date: 'Листопад 2025',
      category: 'Відкриті дані',
      title: 'Open Data Camp: поговоримо про відкриті дані',
      desc: 'Анонс щорічного заходу для аналітиків, журналістів та громадських активістів, які працюють з відкритими даними.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 746,
      date: 'Жовтень 2025',
      category: 'Мережі ЄС',
      title: 'Учасники мереж ЄС визначили пріоритети роботи на найближчий рік',
      desc: 'Зустріч представників громадського суспільства для узгодження планів моніторингу реформ.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80'
    }
  ];

  return (
    <div className="bg-white min-h-screen py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl"
          >
            Новини та Події
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-xl text-slate-600"
          >
            Останні оновлення, аналітичні матеріали та анонси заходів Фундації.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map((item, index) => (
            <motion.article 
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex flex-col bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all group"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-white/90 text-indigo-700 backdrop-blur-sm shadow-sm">
                    <Tag className="w-3 h-3 mr-1" />
                    {item.category}
                  </span>
                </div>
              </div>
              
              <div className="flex flex-col flex-grow p-6">
                <div className="flex items-center text-sm text-slate-500 mb-4">
                  <Calendar className="w-4 h-4 mr-2" />
                  <time dateTime="2026-03-15">{item.date}</time>
                </div>
                
                <h2 className="text-xl font-bold text-slate-900 mb-3 line-clamp-3 group-hover:text-indigo-600 transition-colors">
                  <a href={`/news/${item.id}`}>{item.title}</a>
                </h2>
                
                <p className="text-slate-600 mb-6 line-clamp-3 flex-grow">
                  {item.desc}
                </p>
                
                <div className="mt-auto pt-4 border-t border-slate-200">
                  <a 
                    href={`/news/${item.id}`} 
                    className="inline-flex items-center font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
                  >
                    Читати повністю <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="inline-flex items-center px-6 py-3 border border-slate-300 shadow-sm text-base font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
            Завантажити ще
          </button>
        </div>
      </div>
    </div>
  );
}
