import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary-300 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] bg-indigo-200 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 border border-primary-100 text-primary-600 text-sm font-medium mb-6">
              <Sparkles size={16} />
              <span>Thiết kế website chuyên nghiệp cho Shop</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
              Website Đẹp. <br />
              <span className="gradient-text">Chốt Khách Ngay.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0">
              Giải pháp website toàn diện cho tiệm Nail, Spa, Salon và Shop bán hàng. 
              Tự động hóa đặt lịch, tối ưu doanh thu chỉ trong 24h.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <button className="btn-primary w-full sm:w-auto text-lg group">
                Liên hệ ngay
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <button className="btn-secondary w-full sm:w-auto text-lg">
                Xem demo
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 glass-card p-2 md:p-4 rotate-2 hover:rotate-0 transition-transform duration-500 overflow-hidden">
                {/* Mock Browser UI */}
                <div className="bg-slate-50 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                    <div className="h-8 bg-slate-100 border-b border-slate-200 flex items-center px-3 gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                    </div>
                   <div className="aspect-[4/3] bg-white p-4">
                        <div className="w-full h-8 bg-slate-100 rounded mb-4" />
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="aspect-square bg-slate-50 rounded border border-slate-100" />
                            <div className="aspect-square bg-slate-50 rounded border border-slate-100" />
                        </div>
                        <div className="space-y-2">
                            <div className="h-4 w-3/4 bg-slate-100 rounded" />
                            <div className="h-4 w-1/2 bg-slate-100 rounded" />
                        </div>
                   </div>
                </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary-200 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-indigo-200 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
