import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const demos = [
  { name: 'Aurora Beauty Spa', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop', category: 'Spa & Beauty' },
  { name: 'Urban Barber Shop', image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800&auto=format&fit=crop', category: 'Grooming' },
  { name: 'Floral Boutique', image: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?q=80&w=800&auto=format&fit=crop', category: 'Retail' },
  { name: 'Iron Nest Gym', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop', category: 'Fitness' },
];

const DemoSection = () => {
  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <h2 className="section-title text-white">Dự án tiêu biểu</h2>
            <p className="section-subtitle text-slate-400">
                Khám phá sức mạnh của các dự án chúng tôi đã triển khai thành công.
            </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {demos.map((demo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-800"
            >
              <img 
                src={demo.image} 
                alt={demo.name} 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                <span className="text-primary-400 text-sm font-bold uppercase tracking-wider mb-2">{demo.category}</span>
                <h3 className="text-xl font-bold mb-6">{demo.name}</h3>
                <button className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-2.5 rounded-full font-semibold hover:bg-white hover:text-black transition-all duration-300 w-max">
                  Xem demo <ExternalLink size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DemoSection;
