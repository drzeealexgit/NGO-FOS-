import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-slate-50 min-h-screen py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl"
          >
            Контакти
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-xl text-slate-600"
          >
            Зв'яжіться з нами для співпраці, коментарів чи пропозицій.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-xl p-8 sm:p-12 border border-slate-100"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Напишіть нам</h2>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700">Ім'я та Прізвище</label>
                <div className="mt-1">
                  <input 
                    type="text" 
                    name="name" 
                    id="name" 
                    className="py-3 px-4 block w-full shadow-sm focus:ring-indigo-500 focus:border-indigo-500 border-slate-300 rounded-md bg-slate-50 border" 
                    placeholder="Іван Франко"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">Електронна пошта</label>
                <div className="mt-1">
                  <input 
                    type="email" 
                    name="email" 
                    id="email" 
                    className="py-3 px-4 block w-full shadow-sm focus:ring-indigo-500 focus:border-indigo-500 border-slate-300 rounded-md bg-slate-50 border" 
                    placeholder="ivan@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-700">Тема звернення</label>
                <div className="mt-1">
                  <select 
                    id="subject" 
                    name="subject" 
                    className="py-3 px-4 block w-full shadow-sm focus:ring-indigo-500 focus:border-indigo-500 border-slate-300 rounded-md bg-slate-50 border"
                  >
                    <option>Загальні питання</option>
                    <option>Співпраця (MHPSS / Feel Again)</option>
                    <option>Запит на коментар для ЗМІ</option>
                    <option>Пропозиція партнерства</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700">Повідомлення</label>
                <div className="mt-1">
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={4} 
                    className="py-3 px-4 block w-full shadow-sm focus:ring-indigo-500 focus:border-indigo-500 border-slate-300 rounded-md bg-slate-50 border"
                    placeholder="Ваше повідомлення..."
                  ></textarea>
                </div>
              </div>
              <div>
                <button 
                  type="button" 
                  className="w-full inline-flex justify-center items-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                >
                  Відправити повідомлення
                  <Send className="ml-2 w-5 h-5" />
                </button>
              </div>
            </form>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <div className="bg-slate-900 rounded-2xl shadow-xl p-8 sm:p-12 text-white">
              <h2 className="text-2xl font-bold mb-8">Контактна інформація</h2>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500/20 text-indigo-400">
                      <MapPin className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="ml-6">
                    <h3 className="text-lg font-medium">Адреса</h3>
                    <p className="mt-2 text-slate-300">
                      м. Київ<br />
                      Україна
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-emerald-500/20 text-emerald-400">
                      <Mail className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="ml-6">
                    <h3 className="text-lg font-medium">Електронна пошта</h3>
                    <p className="mt-2 text-slate-300">
                      <span className="italic text-slate-400">Тут доцільно розмістити контактну адресу</span>
                    </p>
                    <p className="mt-1 text-sm text-slate-400">Для загальних питань та ЗМІ</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500/20 text-blue-400">
                      <Phone className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="ml-6">
                    <h3 className="text-lg font-medium">Телефон</h3>
                    <p className="mt-2 text-slate-300 italic text-slate-400">
                      Тут доцільно розмістити номер телефону
                    </p>
                    <p className="mt-1 text-sm text-slate-400">Пн-Пт, 10:00 - 18:00</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-12 pt-8 border-t border-slate-800">
                <h3 className="text-lg font-medium mb-4">Соціальні мережі</h3>
                <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-500 transition-colors">
                    <span className="sr-only">Facebook</span>
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" /></svg>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-500 transition-colors">
                    <span className="sr-only">Twitter</span>
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
