'use client'

import { FiTrash2 } from 'react-icons/fi'
import { useState } from 'react'

export default function Cart({ items = [], onRemove = () => {} }) {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
  })

  const total = items.reduce((sum, item) => sum + item.price, 0)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleOrder = async () => {
    if (!formData.name || !formData.phone || !formData.address) {
      alert('لطفا تمام فیلد‌ها را پر کنید')
      return
    }

    const message = `
سفارش جدید:
نام: ${formData.name}
تلفن: ${formData.phone}
آدرس: ${formData.address}

محصولات:
${items.map(item => `- ${item.name}: ${item.price} تومان`).join('\n')}

مجموع: ${total} تومان
    `

    try {
      // ارسال به تلگرام
      const botToken = process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN
      const chatId = process.env.NEXT_PUBLIC_TELEGRAM_CHAT_ID
      
      await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
        })
      })

      alert('سفارش شما ثبت شد!')
      setFormData({ name: '', phone: '', address: '' })
      setShowForm(false)
    } catch (error) {
      alert('خطا در ارسال سفارش')
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">سبد خریداری</h2>

      {items.length === 0 ? (
        <div className="text-center py-8 text-gray-600">
          سبد خریداری شما خالی است
        </div>
      ) : (
        <>
          <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
            {items.map((item, index) => (
              <div key={index} className="flex justify-between items-center p-4 border-b last:border-b-0">
                <div>
                  <h3 className="font-bold text-gray-800">{item.name}</h3>
                  <p className="text-gray-600">{item.price.toLocaleString()} تومان</p>
                </div>
                <button
                  onClick={() => onRemove(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <FiTrash2 size={20} />
                </button>
              </div>
            ))}
          </div>

          <div className="bg-gray-100 p-4 rounded-lg mb-6">
            <div className="flex justify-between items-center text-lg font-bold">
              <span>مجموع:</span>
              <span className="text-orange-500">{total.toLocaleString()} تومان</span>
            </div>
          </div>

          {!showForm ? (
            <button
              onClick={() => setShowForm(true)}
              className="btn-primary w-full"
            >
              ثبت سفارش
            </button>
          ) : (
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4">اطلاعات تحویل</h3>
              
              <input
                type="text"
                name="name"
                placeholder="نام و نام خانوادگی"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full p-3 border rounded-lg mb-3"
              />
              
              <input
                type="tel"
                name="phone"
                placeholder="شماره تلفن"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full p-3 border rounded-lg mb-3"
              />
              
              <textarea
                name="address"
                placeholder="آدرس تحویل"
                value={formData.address}
                onChange={handleInputChange}
                rows="3"
                className="w-full p-3 border rounded-lg mb-4"
              ></textarea>

              <div className="flex gap-3">
                <button
                  onClick={handleOrder}
                  className="btn-primary flex-1"
                >
                  تایید سفارش
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="btn-secondary flex-1"
                >
                  انصراف
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}