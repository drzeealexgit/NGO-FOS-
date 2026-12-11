import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Users, Target, History, FileText, ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-slate-900 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Про Фундацію
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 max-w-2xl mx-auto text-xl text-slate-300"
          >
            Незалежний аналітичний центр, що діє в Україні з 2001 року.
          </motion.p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="py-16 sm:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Наша місія</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Фундація «Відкрите суспільство» — це незалежний аналітичний центр. Ми працюємо над просуванням цінностей відкритого суспільства через вплив на формування порядку денного державної політики, антикорупцією. Суспільство стає відкритим, коли з ментальним добробутом все гаразд. Саме тому ми поєднуємо експертний аналіз із розбудовою цифрової інфраструктури ментального здоров'я.
              </p>
              
              <div className="space-y-6">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white">
                      <Target className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg leading-6 font-medium text-slate-900">Аналітика та адвокація</h3>
                    <p className="mt-2 text-base text-slate-500">
                      17 років досвіду в області аналізу державної політики і фінансів. Ми здійснюємо моніторинг виконання обіцянок партій, антикорупційної політики та місцевих бюджетів.
                    </p>
                  </div>
                </div>

                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-emerald-500 text-white">
                      <Users className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg leading-6 font-medium text-slate-900">Підтримка суспільства</h3>
                    <p className="mt-2 text-base text-slate-500">
                      Співпраця з програмою Feel Again для надання психосоціальної підтримки (MHPSS) вразливим групам.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-w-4 aspect-h-3 rounded-2xl overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
                  alt="Modern Digital Team" 
                  className="object-cover w-full h-full"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* History Timeline */}
      <div className="bg-slate-50 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Історія успіху</h2>
            <p className="mt-4 text-lg text-slate-600">Ключові віхи розвитку Фундації</p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-slate-200"></div>

            <div className="space-y-12">
              {[
                { year: '2001', title: 'Заснування', desc: 'Створення Фундації "Відкрите суспільство" в Україні.' },
                { year: '2014', title: 'Бюджетна прозорість', desc: 'Вперше в Києві ініціювали та домоглися проведення публічного громадського обговорення міського бюджету.' },
                { year: '2014', title: 'Візуалізований бюджет', desc: 'Першими в Україні розробили візуалізований бюджет Києва для громадян.' },
                { year: '2026', title: 'MHPSS та Feel Again', desc: 'Запуск цифрової інфраструктури ментального добробуту як невід\'ємної складової відкритого суспільства.' },
              ].map((item, index) => (
                <motion.div 
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="md:w-1/2"></div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-indigo-600 text-white font-bold border-4 border-slate-50 z-10">
                    <History className="w-5 h-5" />
                  </div>
                  <div className={`md:w-1/2 p-6 bg-white rounded-xl shadow-sm border border-slate-100 ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'} mt-8 md:mt-0 w-full`}>
                    <span className="text-indigo-600 font-bold text-xl mb-2 block">{item.year}</span>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Reports */}
      <div className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Річні звіти</h2>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[2025, 2024, 2023, 2022].map((year) => (
              <a 
                key={year}
                href="#"
                className="inline-flex items-center px-6 py-4 border border-slate-200 rounded-lg shadow-sm text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 hover:border-indigo-300 transition-all"
              >
                <FileText className="mr-3 h-5 w-5 text-indigo-500" />
                Звіт за {year} рік
              </a>
            ))}
          </div>
          <Link to="/archive" className="inline-flex items-center px-8 py-3 bg-slate-900 text-white rounded-lg font-bold hover:bg-slate-800 transition-colors">
            Перейти до повного архіву <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
