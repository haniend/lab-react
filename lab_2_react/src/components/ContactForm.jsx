    import { useState, useEffect } from 'react';

const ContactForm = ({ isDark }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Таймер на 60 секунд (60000 мс)
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 60000);

    // Очищення таймера, якщо компонент буде видалено
    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  // Стилі залежно від теми
  const modalClass = isDark ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-900 border-gray-200';
  const inputClass = isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300 text-gray-900';

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-[100]">
      <div className={`relative p-8 rounded-xl shadow-2xl max-w-md w-full border ${modalClass}`}>
        
        {/* Кнопка закриття */}
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-gray-500 hover:text-red-500 text-2xl"
        >
          &times;
        </button>

        <h2 className="text-2xl font-bold mb-6 text-center">Зворотній зв'язок</h2>

        {/* Форма Formspree */}
        <form 
          action="https://formspree.io/f/ВСТАВ_СВІЙ_ID" // ЗАМІНИ НА СВІЙ ID З FORMSPREE
          method="POST"
          className="flex flex-col gap-4"
        >
          <div>
            <label className="block mb-1 text-sm">Ім'я</label>
            <input type="text" name="name" required className={`w-full p-2 rounded border ${inputClass}`} />
          </div>

          <div>
            <label className="block mb-1 text-sm">Email</label>
            <input type="email" name="email" required className={`w-full p-2 rounded border ${inputClass}`} />
          </div>

          <div>
            <label className="block mb-1 text-sm">Телефон</label>
            <input type="tel" name="phone" required className={`w-full p-2 rounded border ${inputClass}`} />
          </div>

          <div>
            <label className="block mb-1 text-sm">Повідомлення</label>
            <textarea name="message" rows="3" required className={`w-full p-2 rounded border ${inputClass}`}></textarea>
          </div>

          <button 
            type="submit" 
            className="mt-2 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors"
          >
            Надіслати
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;