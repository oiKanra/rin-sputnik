import { motion } from 'framer-motion';
import { Wrench, Settings, GraduationCap, Headphones, ShieldCheck, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ServicePage() {
  const services = [
    {
      icon: Settings,
      title: 'Пусконаладочные работы',
      description: 'Профессиональный монтаж, установка и настройка оборудования на вашей площадке с проведением приёмочных испытаний.',
      features: ['Монтаж и подключение', 'Калибровка и настройка', 'Приёмочные испытания', 'Передача документации'],
    },
    {
      icon: GraduationCap,
      title: 'Обучение персонала',
      description: 'Обучение ваших специалистов работе с оборудованием, правилам эксплуатации и технике безопасности.',
      features: ['Теоретическая подготовка', 'Практические занятия', 'Рабочие инструкции', 'Сертификаты'],
    },
    {
      icon: Wrench,
      title: 'Техническое обслуживание',
      description: 'Регулярное профилактическое обслуживание для обеспечения стабильной работы оборудования.',
      features: ['Плановое ТО', 'Замена расходных материалов', 'Диагностика', 'Оптимизация параметров'],
    },
    {
      icon: Headphones,
      title: 'Техническая поддержка',
      description: 'Оперативная удалённая и выездная поддержка для решения возникающих вопросов и неисправностей.',
      features: ['Горячая линия', 'Удалённая диагностика', 'Выезд инженера', 'Онлайн-консультации'],
    },
    {
      icon: ShieldCheck,
      title: 'Гарантийное обслуживание',
      description: 'Полное гарантийное обслуживание в соответствии с условиями производителя оборудования.',
      features: ['Гарантия от 1 года', 'Замена комплектующих', 'Бесплатный ремонт', 'Продление гарантии'],
    },
    {
      icon: Clock,
      title: 'Модернизация',
      description: 'Обновление и модернизация существующего оборудования для повышения производительности.',
      features: ['Апгрейд ПО', 'Замена компонентов', 'Расширение функционала', 'Консультации'],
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
            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4">Сервис и поддержка</h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              Полный цикл сервисного обслуживания поставленного оборудования — от пусконаладки 
              до планового технического обслуживания и модернизации
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-xl hover:border-blue-200 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{service.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-3">Как мы работаем</h2>
            <p className="text-slate-500">Прозрачный процесс от заявки до результата</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Заявка', description: 'Вы оставляете заявку на сервисное обслуживание' },
              { step: '02', title: 'Диагностика', description: 'Проводим диагностику и определяем объём работ' },
              { step: '03', title: 'Выполнение', description: 'Выполняем работы в согласованные сроки' },
              { step: '04', title: 'Результат', description: 'Сдаём работу и предоставляем гарантию' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative text-center"
              >
                <div className="text-5xl font-bold text-blue-100 mb-3">{item.step}</div>
                <h3 className="text-base font-semibold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.description}</p>
              </motion.div>
            ))}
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
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">Нужен сервис?</h2>
          <p className="text-slate-300 leading-relaxed mb-8 max-w-2xl mx-auto">
            Свяжитесь с нами для получения консультации по сервисному обслуживанию. 
            Мы подготовим индивидуальное предложение под ваше оборудование.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/kontakty"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-all hover:shadow-xl hover:shadow-blue-600/25"
            >
              Оставить заявку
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
