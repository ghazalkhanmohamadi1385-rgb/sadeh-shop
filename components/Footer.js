'use client'

import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-12">
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">صادق شاپ</h3>
            <p className="text-gray-400">بهترین محصولات خانگی و آشپزخانه با قیمت مناسب</p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">تماس با ما</h3>
            <div className="flex items-center gap-2 mb-2">
              <FiPhone size={18} />
              <span>09xxxxxxxxx</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <FiMail size={18} />
              <span>info@sadeh-shop.ir</span>
            </div>
            <div className="flex items-center gap-2">
              <FiMapPin size={18} />
              <span>تهران</span>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">لینک‌های سریع</h3>
            <ul className="text-gray-400 space-y-2">
              <li><a href="#" className="hover:text-orange-500">خانه</a></li>
              <li><a href="#" className="hover:text-orange-500">محصولات</a></li>
              <li><a href="#" className="hover:text-orange-500">شرایط و ضوابط</a></li>
              <li><a href="#" className="hover:text-orange-500">سیاست حریم خصوصی</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center text-gray-400">
          <p>&copy; 2024 صادق شاپ. تمام حقوق محفوظ است.</p>
        </div>
      </div>
    </footer>
  )
}