import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Zap } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
        {/* Background Decorative */}
        <div className="absolute inset-0 bg-primary-600 -z-10" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 text-center">
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-white"
        >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium mb-8">
              <Zap size={16} fill="currentColor" />
              <span>Ưu đãi giới hạn tháng này</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                Sẵn sàng bứt phá doanh thu <br /> cùng website thế hệ mới?
            </h2>
            <p className="text-xl text-primary-100 mb-12 max-w-2xl mx-auto">
                Nhận demo miễn phí và tư vấn giải pháp tối ưu nhất cho cửa hàng của bạn trong vòng 24h.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <button className="px-10 py-5 bg-white text-primary-600 rounded-full font-bold text-lg hover:bg-primary-50 hover:shadow-2xl transition-all duration-300 flex items-center gap-2 active:scale-95 group">
                <MessageSquare size={22} className="group-hover:rotate-12 transition-transform" />
                Đăng ký nhận Demo ngay
              </button>
              <button className="px-10 py-5 bg-transparent text-white border-2 border-white/30 rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300 active:scale-95">
                Xem bảng giá chi tiết
              </button>
            </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
