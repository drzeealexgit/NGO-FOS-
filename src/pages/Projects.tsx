import { motion } from 'motion/react';
import { HeartPulse, Globe2, ShieldCheck, Leaf, ArrowRight } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      id: 'feel-again',
      title: 'Програма Feel Again (MHPSS)',
      category: 'Цифрова інфраструктура MHPSS',
      icon: <HeartPulse className="w-8 h-8 text-emerald-500" />,
      desc: 'FEEL Again — це цифрова інтеграційна інфраструктура, що створює умови для формалізації та розвитку приватної практики MHPSS. Забезпечує сталий розвиток сектору зайнятості, цифровий супровід клієнта на єдиному шляху та багатоканальне спів-фінансування з відстеженням трансакцій до конкретного клінічного результату. Вартість для держави — нуль.',
      features: ['Цифровий супровід бенефіціара', 'Моніторинг протоколів надання послуг', 'Вимірюваний клінічний результат для НСЗУ'],
      color: 'emerald',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'open-environment',
      title: 'Відкрите Довкілля',
      category: 'Екологічний моніторинг',
      icon: <Leaf className="w-8 h-8 text-green-500" />,
      desc: 'Моніторинг екологічної політики, відкриття екологічних даних та контроль якості довкілля. Ми працюємо над забезпеченням прозорості екологічного стану громад та імплементацією європейських стандартів захисту довкілля.',
      features: ['Моніторинг екологічної політики', 'Відкриття екологічних даних', 'Громадський контроль якості довкілля'],
      color: 'green',
      image: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'euro-integration',
      title: 'Євроінтеграція',
      category: 'Аналіз політики',
      icon: <Globe2 className="w-8 h-8 text-blue-500" />,
      desc: 'Моніторинг виконання Угоди про асоціацію між Україною та ЄС. Аналіз відповідності українського законодавства європейським стандартам та адвокація необхідних реформ.',
      features: ['Моніторинг Угоди про асоціацію', 'Аналіз законодавчої відповідності', 'Адвокація європейських реформ'],
      color: 'blue',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'anticorruption',
      title: 'Антикорупція',
      category: 'Прозорість та Аудит',
      icon: <ShieldCheck className="w-8 h-8 text-indigo-500" />,
      desc: 'Моніторинг виконання антикорупційної стратегії, аналіз декларацій посадових осіб та моніторинг публічних закупівель. Ми працюємо над зменшенням корупційних ризиків у державному управлінні.',
      features: ['Моніторинг антикорупційної стратегії', 'Аналіз декларацій', 'Контроль публічних закупівель'],
      color: 'indigo',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl"
          >
            Проєкти та Аналітика
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-xl text-slate-600"
          >
            Наші ключові ініціативи, спрямовані на розвиток відкритого суспільства, євроінтеграцію та підтримку громадян.
          </motion.p>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className={`bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 flex flex-col lg:flex-row ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center mb-6">
                  <div className={`w-16 h-16 rounded-xl bg-${project.color}-50 flex items-center justify-center mr-6`}>
                    {project.icon}
                  </div>
                  <div>
                    <span className={`text-sm font-bold text-${project.color}-600 uppercase tracking-wider`}>
                      {project.category}
                    </span>
                    <h2 className="text-2xl font-bold text-slate-900 mt-1">{project.title}</h2>
                  </div>
                </div>
                
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  {project.desc}
                </p>
                
                <div className="mb-8">
                  <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Ключові компоненти:</h3>
                  <ul className="space-y-3">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-slate-700">
                        <div className={`w-2 h-2 rounded-full bg-${project.color}-500 mr-3`}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href={`#${project.id}`} className={`inline-flex items-center font-semibold text-${project.color}-600 hover:text-${project.color}-700 transition-colors`}>
                    Детальніше про проєкт <ArrowRight className="ml-2 w-5 h-5" />
                  </a>
                  {project.id === 'feel-again' && (
                    <a href="https://feelagain.me" target="_blank" rel="noopener noreferrer" className="inline-flex items-center font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
                      feelagain.me <Globe2 className="ml-2 w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
              
              <div className="lg:w-1/2 bg-slate-100 relative min-h-[300px]">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
