import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Phone,
  Mail,
  ChevronRight,
  Layers,
  Wind,
  Droplets,
  Beaker,
  Flame,
  Cpu,
  FlaskConical,
  Gauge,
  Search,
  Zap,
  Thermometer,
  Box,
  Sun,
  Shield,
} from 'lucide-react';
import { catalogItems } from '../data/catalog';

const iconMap: Record<string, any> = {
  Layers, Wind, Droplets, Beaker, Flame, Cpu, FlaskConical,
  Gauge, Search, Zap, Thermometer, Box, Sun, Shield,
};

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = catalogItems.find((item) => item.slug === slug);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Страница не найдена</h1>
        <p className="text-slate-500 mb-6">Данное оборудование не найдено в каталоге</p>
        <Link
          to="/oborudovanie"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  const Icon = iconMap[product.icon] || Layers;

  // Related items from same category
  const relatedItems = catalogItems
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  return (
    <div>
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-slate-400 hover:text-slate-600 transition-colors">Главная</Link>
            <ChevronRight className="w-3 h-3 text-slate-300" />
            <Link to="/oborudovanie" className="text-slate-400 hover:text-slate-600 transition-colors">Оборудование</Link>
            <ChevronRight className="w-3 h-3 text-slate-300" />
            <span className="text-slate-700 font-medium truncate">{product.title}</span>
          </nav>
        </div>
      </div>

      {/* Product Hero */}
      <section className="py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              {product.image ? (
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${product.color} flex items-center justify-center`}>
                  <Icon className="w-24 h-24 text-white/80" />
                </div>
              )}
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="mb-3">
                <span className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">
                  {product.category}
                </span>
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-4">
                {product.title}
              </h1>
              <p className="text-slate-600 leading-relaxed mb-6">
                {product.fullDescription}
              </p>

              {/* Features */}
              <div className="mb-8">
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">
                  Ключевые особенности
                </h3>
                <ul className="space-y-2.5">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-blue-600" />
                      </div>
                      <span className="text-sm text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Models */}
              {product.models && (
                <div className="mb-8">
                  <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">
                    Модели
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.models.map((model) => (
                      <span
                        key={model}
                        className="px-3 py-1.5 bg-slate-100 text-slate-700 text-sm font-medium rounded-lg"
                      >
                        {model}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/kontakty"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-all hover:shadow-lg hover:shadow-blue-600/25"
                >
                  Запросить предложение
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+74957965096"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-900 font-medium rounded-xl transition-all"
                >
                  <Phone className="w-4 h-4" />
                  Позвонить
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related */}
      {relatedItems.length > 0 && (
        <section className="py-12 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Связанное оборудование</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedItems.map((item) => {
                const RelIcon = iconMap[item.icon] || Layers;
                return (
                  <Link
                    key={item.id}
                    to={`/oborudovanie/${item.slug}`}
                    className="group bg-white rounded-xl border border-slate-200 hover:border-blue-200 hover:shadow-lg transition-all p-5"
                  >
                    {item.image ? (
                      <div className="aspect-[16/10] rounded-lg overflow-hidden bg-slate-100 mb-4">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    ) : (
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}>
                        <RelIcon className="w-5 h-5 text-white" />
                      </div>
                    )}
                    <h3 className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">{item.description}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
