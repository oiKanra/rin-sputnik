import { motion } from 'framer-motion';
import { Users, Target, Award, TrendingUp } from 'lucide-react';

export default function AboutPage() {
  const milestones = [
    { year: '2010', title: 'Основание компании', description: 'Начало деятельности в сфере поставок оборудования для микроэлектроники' },
    { year: '2013', title: 'Расширение ассортимента', description: 'Добавление линеек оборудования для литографии и измерений' },
    { year: '2016', title: 'Собственный сервисный центр', description: 'Открытие сервисного центра для технического обслуживания' },
    { year: '2019', title: '500+ клиентов', description: 'Достигнут рубеж в 500 успешных проектов оснащения предприятий' },
    { year: '2022', title: 'Импортозамещение', description: 'Активное участие в программах импортозамещения оборудования' },
    { year: '2025', title: 'Лидер рынка', description: 'Один из ведущих поставщиков оборудования для полупроводниковой отрасли' },
  ];

  const values = [
    {
      icon: Target,
      title: 'Точность',
      description: 'Внимательное отношение к каждой детали в подборе и поставке оборудования',
    },
    {
      icon: Users,
      title: 'Партнёрство',
      description: 'Долгосрочные отношения с клиентами, основанные на доверии и взаимной выгоде',
    },
    {
      icon: Award,
      title: 'Качество',
      description: 'Работа только с проверенными производителями и сертифицированным оборудованием',
    },
    {
      icon: TrendingUp,
      title: 'Развитие',
      description: 'Постоянное расширение ассортимента и внедрение новых технологических решений',
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4">О компании</h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              Более 15 лет мы оснащаем российские предприятия микроэлектроники и научные учреждения 
              современным оборудованием для производства и исследований полупроводниковых приборов
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-6">Наша миссия</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Мы стремимся обеспечить российскую микроэлектронику современным оборудованием мирового уровня, 
                способствуя развитию высокотехнологичных отраслей и научных исследований.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Наша команда экспертов помогает клиентам выбирать оптимальные решения, обеспечивая полный цикл 
                поддержки — от подбора оборудования до пусконаладки, обучения персонала и технического обслуживания.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">15+</div>
                <div className="text-sm text-slate-600">Лет на рынке</div>
              </div>
              <div className="bg-emerald-50 rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-emerald-600 mb-2">500+</div>
                <div className="text-sm text-slate-600">Клиентов</div>
              </div>
              <div className="bg-violet-50 rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-violet-600 mb-2">1000+</div>
                <div className="text-sm text-slate-600">Проектов</div>
              </div>
              <div className="bg-amber-50 rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-amber-600 mb-2">50+</div>
                <div className="text-sm text-slate-600">Партнёров</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-3">Наши ценности</h2>
            <p className="text-slate-500">Принципы, которые лежат в основе нашей работы</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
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
                  <h3 className="text-base font-semibold text-slate-900 mb-2">{value.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-3">Наша история</h2>
            <p className="text-slate-500">Ключевые этапы развития компании</p>
          </div>
          <div className="relative">
            {/* Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200 hidden md:block" />
            
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="relative flex gap-6 items-start"
                >
                  {/* Dot */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-blue-600/25">
                      {milestone.year}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition-shadow">
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">{milestone.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
