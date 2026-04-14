import React from 'react';
import { Scissors, Sparkles, ShoppingBag, Dumbbell, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const industries = [
  {
    title: 'Quán cắt tóc',
    icon: <Scissors className="text-blue-500" />,
    desc: 'Hệ thống đặt lịch thông minh, tối ưu giờ vàng cho Salon.',
    bg: 'bg-blue-50'
  },
  {
    title: 'Nail / Spa',
    icon: <Sparkles className="text-pink-500" />,
    desc: 'Quản lý liệu trình, nhắc lịch tự động, gallery ảnh đẹp.',
    bg: 'bg-pink-50'
  },
  {
    title: 'Shop bán hàng',
    icon: <ShoppingBag className="text-orange-500" />,
    desc: 'Thanh toán nhanh gọn, quản lý tồn kho, kết nối vận chuyển.',
    bg: 'bg-orange-50'
  },
  {
    title: 'Gym / PT',
    icon: <Dumbbell className="text-purple-500" />,
    desc: 'Đăng ký khóa học, quản lý hội viên, báo cáo doanh thu.',
    bg: 'bg-purple-50'
  }
];

const IndustrySection = () => {
  return (
    <section className="py-24 bg-slate-50/50">
      <div className="container mx-auto px-6">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <h2 className="section-title">Phù hợp với mọi nhu cầu</h2>
            <p className="section-subtitle">
                Chúng tôi cung cấp giải pháp chuyên sâu cho từng ngành nghề đặc thù của bạn.
            </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-600/5 transition-all duration-300 flex flex-col items-start group"
            >
              <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {React.cloneElement(item.icon, { size: 28 })}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-slate-500 mb-6 leading-relaxed">
                {item.desc}
              </p>
              <button className="flex items-center gap-1 text-primary-600 font-semibold group-hover:gap-2 transition-all">
                Tìm hiểu thêm <ChevronRight size={18} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustrySection;
