import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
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
  ChevronRight,
} from 'lucide-react';
import { catalogItems, categories } from '../data/catalog';

const iconMap: Record<string, any> = {
  Layers, Wind, Droplets, Beaker, Flame, Cpu, FlaskConical,
  Gauge, Search, Zap, Thermometer, Box, Sun, Shield,
};

export default function CatalogPage() {
  const [activeCategory, setActiveCategory] = useState('Все');

  const filteredItems = activeCategory === 'Все'
    ? catalogItems
    : catalogItems.filter(item => item.category === activeCategory);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <h1 className="text-2xl lg:text-4xl font-bold text-white mb-3">Каталог оборудования</h1>
          <p className="text-slate-300 max-w-2xl">
            Полный ассортимент оборудования для полупроводникового производства и исследований
          </p>
        </div>
      </section>

      {/* Catalog */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                    activeCategory === cat
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="text-sm text-slate-500">
              Найдено: <span className="font-semibold text-slate-900">{filteredItems.length}</span>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item, index) => {
              const Icon = iconMap[item.icon] || Layers;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                >
                  <Link
                    to={`/oborudovanie/${item.slug}`}
                    className="group relative bg-white rounded-2xl border border-slate-200/80 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-600/5 transition-all duration-300 overflow-hidden h-full flex flex-col"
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

                    <div className="p-6 flex-1 flex flex-col">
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
                      <p className="text-sm text-slate-500 leading-relaxed flex-1">
                        {item.description}
                      </p>
                      <div className="mt-4 flex items-center gap-1 text-sm font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        Подробнее <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
