import React from 'react';
import { MessageCircle, Globe, Share2, Mail, MapPin, Phone } from 'lucide-react';


const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 text-white font-bold text-2xl mb-6">
              <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                <div className="w-5 h-5 bg-white rounded-sm rotate-45" />
              </div>
              WebShopPro
            </div>
            <p className="mb-6 leading-relaxed">
              Kiến tạo không gian số đẳng cấp cho các doanh nghiệp vừa và nhỏ tại Việt Nam. 
              Mang khách hàng đến gần hơn với thương hiệu của bạn.
            </p>
            <div className="flex gap-4">
              {[MessageCircle, Globe, Share2].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-primary-600 hover:border-primary-600 hover:text-white transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Dịch vụ</h4>
            <ul className="space-y-4">
              {['Thiết kế Website', 'Tối ưu SEO', 'Digital Marketing', 'Quản lý Fanpage', 'Chụp ảnh sản phẩm'].map((item) => (
                <li key={item}><a href="#" className="hover:text-primary-400 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Công ty</h4>
            <ul className="space-y-4">
              {['Về chúng tôi', 'Dự án đã làm', 'Blog kiến thức', 'Tuyển dụng', 'Liên hệ'].map((item) => (
                <li key={item}><a href="#" className="hover:text-primary-400 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Liên hệ</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-primary-500 shrink-0" />
                <span>123 Đường Láng, Đống Đa, Hà Nội</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-primary-500 shrink-0" />
                <span>098 765 4321</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-primary-500 shrink-0" />
                <span>contact@webshoppro.vn</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-sm">
          <p>© 2024 WebShopPro. Tất cả quyền được bảo lưu. Thiết kế bởi Đội ngũ WebShopPro.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
