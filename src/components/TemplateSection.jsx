import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout } from 'lucide-react';

const categories = ['Tất cả', 'Spa & Nail', 'Thời trang', 'Salon', 'Ẩm thực'];

const templates = [
  { id: 1, title: 'Graceful Nails', category: 'Spa & Nail', image: 'https://images.unsplash.com/photo-1632345031435-81979cd75a00?q=80&w=800&auto=format&fit=crop' },
  { id: 2, title: 'Modern Cuts', category: 'Salon', image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=800&auto=format&fit=crop' },
  { id: 3, title: 'Vogue Boutique', category: 'Thời trang', image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=800&auto=format&fit=crop' },
  { id: 4, title: 'Green Bowl', category: 'Ẩm thực', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop' },
  { id: 5, title: 'Heal & Soul', category: 'Spa & Nail', image: 'https://images.unsplash.com/photo-1544161515-4af6b1d462c2?q=80&w=800&auto=format&fit=crop' },
  { id: 6, title: 'Barber Pro', category: 'Salon', image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=800&auto=format&fit=crop' },
];

const TemplateSection = () => {
  const [activeTab, setActiveTab] = useState('Tất cả');

  const filteredTemplates = activeTab === 'Tất cả' 
    ? templates 
    : templates.filter(t => t.category === activeTab);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="section-title">Kho Template đa dạng</h2>
        <p className="section-subtitle">Chọn một giao diện bạn thích, chúng tôi sẽ tùy chỉnh theo thương hiệu của bạn.</p>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeTab === cat 
                ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {filteredTemplates.map((template) => (
              <motion.div
                key={template.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group glass-card overflow-hidden"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={template.image} 
                    alt={template.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold">{template.title}</h3>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-50 px-2 py-1 rounded">{template.category}</span>
                  </div>
                  <button className="w-full py-3 border border-slate-200 rounded-xl font-semibold hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-all duration-300 flex items-center justify-center gap-2">
                    Dùng thử mẫu này <Layout size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default TemplateSection;
