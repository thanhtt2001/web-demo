import React from 'react';
import { Calendar, Package, BarChart3, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    title: 'Khách tự đặt lịch 24/7',
    desc: 'Giảm tải việc nghe điện thoại. Khách hàng dễ dàng chọn giờ phù hợp và đặt lịch ngay trên web.',
    icon: <Calendar className="w-6 h-6 text-white" />,
    color: 'bg-indigo-600'
  },
  {
    title: 'Quản lý đơn hàng tập trung',
    desc: 'Theo dõi mọi giao dịch, tình trạng đơn hàng và tồn kho một cách đơn giản, trực quan.',
    icon: <Package className="w-6 h-6 text-white" />,
    color: 'bg-primary-600'
  },
  {
    title: 'Theo dõi doanh thu real-time',
    desc: 'Báo cáo thông minh giúp bạn nắm bắt tình hình kinh doanh mọi lúc, mọi nơi ngay trên điện thoại.',
    icon: <BarChart3 className="w-6 h-6 text-white" />,
    color: 'bg-emerald-600'
  }
];

const FeatureSection = () => {
  return (
    <section className="py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex-1 space-y-8"
          >
            <div>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
                    Mạnh mẽ hơn bất kỳ giải pháp nào khác
                </h2>
                <p className="text-lg text-slate-500 leading-relaxed">
                    Chúng tôi không chỉ làm website, chúng tôi xây dựng công cụ giúp bạn bứt phá doanh thu và quản lý cửa hàng hiệu quả hơn.
                </p>
            </div>
            
            <div className="space-y-6">
              {['Giao diện chuẩn UI/UX hiện đại', 'Tối ưu SEO - Lên Top tìm kiếm', 'Tốc độ load trang cực nhanh', 'Hỗ trợ kỹ thuật 24/7'].map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center">
                    <CheckCircle2 size={18} className="text-emerald-500" />
                  </div>
                  <span className="font-medium text-slate-700">{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="flex-1 grid gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 flex gap-6 group hover:translate-x-2 transition-transform duration-300"
              >
                <div className={`shrink-0 w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-slate-500 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
