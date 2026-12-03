import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Shield,
  Truck,
  Wrench,
  Clock,
  Layers,
  Wind,
  Droplets,
  Cpu,
  Gauge,
  Flame,
} from 'lucide-react';
import { catalogItems } from '../data/catalog';

const iconMap: Record<string, any> = {
  Layers, Wind, Droplets, Cpu, Gauge, Flame,
};

const topItems = catalogItems.slice(0, 6);

const advantages = [
  { icon: Truck, title: 'Поставка со склада', description: 'Оборудование в наличии на складе в Москве с доставкой от 1 дня' },
  { icon: Wrench, title: 'Сервис и поддержка', description: 'Пусконаладка, обучение персонала и техническое обслуживание' },
  { icon: Shield, title: 'Гарантия качества', description: 'Официальная гарантия производителя на всё оборудование' },
  { icon: Clock, title: 'Оперативность', description: 'Подбор оборудования и коммерческое предложение за 1 день' },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-600/10 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-28">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6">
                <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                <span className="text-xs font-medium text-blue-300">Каталог оборудования 2025</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
                Оборудование для полупроводникового производства
              </h1>
              <p className="text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl">
                Оснащаем российские предприятия микроэлектроники и научные учреждения 
                современным промышленным и лабораторным оборудованием
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/oborudovanie"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-all hover:shadow-xl hover:shadow-blue-600/25"
                >
                  Смотреть каталог
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/kontakty"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/15 text-white font-medium rounded-xl border border-white/10 transition-all"
                >
                  Запросить КП
                </Link>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10"
            >
              <div>
                <div className="text-2xl lg:text-3xl font-bold text-white">14+</div>
                <div className="text-sm text-slate-400 mt-1">Категорий оборудования</div>
              </div>
              <div>
                <div className="text-2xl lg:text-3xl font-bold text-white">500+</div>
                <div className="text-sm text-slate-400 mt-1">Позиций в каталоге</div>
              </div>
              <div>
                <div className="text-2xl lg:text-3xl font-bold text-white">15 лет</div>
                <div className="text-sm text-slate-400 mt-1">На рынке</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Equipment */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-slate-900">Популярное оборудование</h2>
              <p className="text-slate-500 mt-2">Наиболее востребованные решения для вашего производства</p>
            </div>
            <Link
              to="/oborudovanie"
              className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
            >
              Весь каталог
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {topItems.map((item, index) => {
              const Icon = iconMap[item.icon] || Layers;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Link
                    to={`/oborudovanie/${item.slug}`}
                    className="group relative bg-white rounded-2xl border border-slate-200/80 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-600/5 transition-all duration-300 overflow-hidden"
                  >
                    {/* Image */}
                    {item.image && (
                      <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}
                    
                    <div className="p-6">
                      {!item.image && (
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                      )}
                      <div className="mb-2">
                        <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                          {item.category}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-slate-900">Почему выбирают нас</h2>
            <p className="text-slate-500 mt-2 max-w-2xl mx-auto">
              Комплексное оснащение предприятий — от подбора оборудования до пусконаладки и сервиса
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((adv, index) => {
              const Icon = adv.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="text-center p-6 rounded-2xl bg-slate-50 hover:bg-blue-50 transition-colors"
                >
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 mb-2">{adv.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{adv.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }} />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            Нужна консультация по подбору оборудования?
          </h2>
          <p className="text-slate-300 leading-relaxed mb-8 max-w-2xl mx-auto">
            Наши специалисты помогут подобрать оптимальное решение под ваши задачи и бюджет.
            Подготовим коммерческое предложение за 1 рабочий день.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/kontakty"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-all hover:shadow-xl hover:shadow-blue-600/25"
            >
              Связаться с нами
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+74957965096"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/15 text-white font-medium rounded-xl border border-white/10 transition-all"
            >
              +7 495 796-50-96
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
