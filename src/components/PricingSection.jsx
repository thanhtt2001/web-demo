import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const plans = [
  {
    name: 'Basic',
    price: '3,900,000đ',
    desc: 'Phù hợp cho shop nhỏ mới bắt đầu.',
    features: ['Giao diện chuẩn Mobile', 'Hosting & Domain 1 năm', 'Bản đồ & Liên hệ', 'Tối ưu SEO cơ bản', 'Hỗ trợ 24/7'],
    popular: false
  },
  {
    name: 'Standard',
    price: '7,900,000đ',
    desc: 'Giải pháp toàn diện để bứt phá.',
    features: ['Mọi thứ ở gói Basic', 'Hệ thống Đặt lịch / Đơn hàng', 'Thanh toán trực tuyến', 'Tích hợp Chatbot AI', 'Báo cáo doanh thu'],
    popular: true
  },
  {
    name: 'Custom',
    price: 'Liên hệ',
    desc: 'Thiết kế riêng theo yêu cầu đặc thù.',
    features: ['Thiết kế độc bản 100%', 'Tính năng theo yêu cầu', 'App Mobile đi kèm', 'Tư vấn Marketing', 'Bảo trì trọn đời'],
    popular: false
  }
];

const PricingSection = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <h2 className="section-title">Bảng giá minh bạch</h2>
        <p className="section-subtitle">Không ẩn phí, không rắc rối. Chọn gói phù hợp với quy mô của bạn.</p>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl border ${
                plan.popular 
                  ? 'bg-white border-primary-500 shadow-2xl shadow-primary-500/10 scale-105 z-10' 
                  : 'bg-white/50 border-slate-200'
              } flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                  Phổ biến nhất
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-slate-500 text-sm mb-6">{plan.desc}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold">{plan.price}</span>
                  {plan.price !== 'Liên hệ' && <span className="text-slate-400 font-medium">/một lần</span>}
                </div>
              </div>
              
              <div className="space-y-4 mb-8 flex-1">
                {plan.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
                      <Check size={14} className="text-primary-600" />
                    </div>
                    <span className="text-slate-600 text-sm">{feat}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-4 rounded-xl font-bold transition-all duration-300 ${
                plan.popular 
                  ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-600/20' 
                  : 'bg-slate-900 text-white hover:bg-black'
              }`}>
                Chọn gói này
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
