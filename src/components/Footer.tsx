import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center">
                <span className="text-white font-bold text-sm">СМ</span>
              </div>
              <div>
                <div className="text-sm font-bold text-white leading-tight">СПУТНИК</div>
                <div className="text-xs text-slate-400 leading-tight">МИКРОТЕХНОЛОГИЙ</div>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Оснащение предприятий микроэлектроники и научных учреждений современным оборудованием
            </p>
          </div>

          {/* Catalog */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Каталог</h4>
            <ul className="space-y-2.5">
              <li><Link to="/oborudovanie/nanesenie-pokrytij-centrifugirovaniem" className="text-sm text-slate-400 hover:text-white transition-colors">Нанесение покрытий</Link></li>
              <li><Link to="/oborudovanie/bezmaskovaya-litografiya" className="text-sm text-slate-400 hover:text-white transition-colors">Литография</Link></li>
              <li><Link to="/oborudovanie/zondovye-stancii" className="text-sm text-slate-400 hover:text-white transition-colors">Зондовые станции</Link></li>
              <li><Link to="/oborudovanie/izmerenie-soprotivleniya-chetyrehzondovym-metodom" className="text-sm text-slate-400 hover:text-white transition-colors">Измерения</Link></li>
              <li><Link to="/oborudovanie" className="text-sm text-slate-400 hover:text-white transition-colors">Весь каталог →</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Компания</h4>
            <ul className="space-y-2.5">
              <li><Link to="/o-kompanii" className="text-sm text-slate-400 hover:text-white transition-colors">О нас</Link></li>
              <li><Link to="/servis" className="text-sm text-slate-400 hover:text-white transition-colors">Сервис</Link></li>
              <li><Link to="/kontakty" className="text-sm text-slate-400 hover:text-white transition-colors">Контакты</Link></li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Контакты</h4>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-500" />
                <a href="tel:+74957965096" className="text-sm text-slate-400 hover:text-white transition-colors">+7 495 796-50-96</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-500" />
                <a href="mailto:info@sputnik-micro.ru" className="text-sm text-slate-400 hover:text-white transition-colors">info@sputnik-micro.ru</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-500" />
                <span className="text-sm text-slate-400">Москва, Россия</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © 2025 Спутник Микротехнологий. Все права защищены.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Политика конфиденциальности</a>
            <a href="#" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Обработка персональных данных</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
