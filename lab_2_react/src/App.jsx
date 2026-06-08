import { useState } from 'react';
import Header from './components/Header';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm'; // Імпорт нової форми

function App() {
  const [isDark, setIsDark] = useState(false);

  const pageClass = isDark ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900';
  const blockClass = isDark ? 'bg-gray-800 text-white border-gray-700' : 'bg-white text-gray-900 border-gray-200';

  return (
    <div className={`min-h-screen transition-colors duration-300 ${pageClass}`}>
      <div className="max-w-2xl mx-auto p-8">
        
        <button 
          onClick={() => setIsDark(!isDark)}
          className="mb-8 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          {isDark ? 'Світла тема' : 'Темна тема'}
        </button>

        <div className={`p-6 rounded-lg border mb-6 ${blockClass}`}> <Header /> </div>
        <div className={`p-6 rounded-lg border mb-6 ${blockClass}`}> <Experience /> </div>
        <div className={`p-6 rounded-lg border mb-6 ${blockClass}`}> <Education /> </div>
        <div className={`p-6 rounded-lg border mb-6 ${blockClass}`}> <Skills /> </div>
        <div className={`p-6 rounded-lg border mb-6 ${blockClass}`}> <Reviews /> </div>
        <div className={`p-6 rounded-lg border mb-6 ${blockClass}`}> <Footer /> </div>
        
        {/* Модалка сама відкриється через хвилину */}
        <ContactForm isDark={isDark} />
        
      </div>
    </div>
  );
}

export default App;