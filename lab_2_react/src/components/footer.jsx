import { useEffect, useState } from 'react';

function Footer() {
  const [sysInfo, setSysInfo] = useState('');

  useEffect(() => {
    const info = `Браузер: ${navigator.userAgent}, Платформа: ${navigator.platform}`;
    localStorage.setItem('systemInfo', info);
    setSysInfo(localStorage.getItem('systemInfo'));
  }, []);

  return (
    <footer className="bg-gray-800 text-white p-4 mt-10 text-center text-xs">
      <p>Системна інформація: {sysInfo}</p>
    </footer>
  );
}

export default Footer;