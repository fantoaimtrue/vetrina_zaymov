import React, { useState, useEffect } from 'react';
import { UserIcon, PhoneIcon, CheckCircleIcon } from './icons';

interface LandingPageProps {
  onSubmit: () => void;
}

const CountdownTimer = () => {
  const calculateTimeLeft = () => {
    const year = new Date().getFullYear();
    const difference = +new Date(`${year}-11-12T00:00:00`) - +new Date();
    let timeLeft: { [key: string]: number } = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  // FIX: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
  const timerComponents: React.ReactElement[] = [];
  const labels: { [key: string]: string } = {
    days: 'д',
    hours: 'ч',
    minutes: 'м',
    seconds: 'с',
  };

  Object.keys(timeLeft).forEach((interval) => {
    timerComponents.push(
      <div key={interval} className="text-center">
        <span className="text-xl font-bold">{String(timeLeft[interval]).padStart(2, '0')}</span>
        <span className="block text-xs uppercase">{labels[interval]}</span>
      </div>
    );
  });

  return (
    <div className="flex items-center justify-center gap-3 text-white">
      {timerComponents.length ? timerComponents : <span>Акция завершена!</span>}
    </div>
  );
};


const LandingPage: React.FC<LandingPageProps> = ({ onSubmit }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ fullName?: string; phone?: string }>({});

  const validate = () => {
    const newErrors: { fullName?: string; phone?: string } = {};
    if (!fullName.trim()) {
      newErrors.fullName = 'ФИО не может быть пустым';
    } else if (fullName.trim().split(' ').length < 2) {
      newErrors.fullName = 'Введите полное имя и фамилию';
    }
    if (!phone.trim()) {
      newErrors.phone = 'Номер телефона не может быть пустым';
    } else if (!/^\+?[78][-\s(]?\d{3}\)?[-\s]?\d{3}[-\s]?\d{2}[-\s]?\d{2}$/.test(phone)) {
      newErrors.phone = 'Неверный формат номера телефона';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-100">
      <div className="w-full max-w-md">
        <div className="bg-green-600 text-white p-3 rounded-xl shadow-lg mb-6 text-center">
            <h2 className="text-base font-semibold mb-1">До конца акции осталось:</h2>
            <CountdownTimer />
        </div>

        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3 leading-tight tracking-tight">
            Главная распродажа займов <span className="text-green-600">11.11</span>
          </h1>
          <p className="text-lg text-gray-600">Заполните форму, и мы подберем лучшие предложения для вас.</p>
        </div>

        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-gray-200">
          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-4">
              <label htmlFor="fullName" className="sr-only">ФИО</label>
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  id="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ваше ФИО"
                  className={`w-full bg-gray-50 border ${errors.fullName ? 'border-red-500' : 'border-gray-300'} text-gray-900 placeholder-gray-400 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-300`}
                />
              </div>
              {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
            </div>
            <div className="mb-6">
              <label htmlFor="phone" className="sr-only">Номер телефона</label>
              <div className="relative">
                <PhoneIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="tel"
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+7 (999) 123-45-67"
                  className={`w-full bg-gray-50 border ${errors.phone ? 'border-red-500' : 'border-gray-300'} text-gray-900 placeholder-gray-400 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-300`}
                />
              </div>
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
            </div>
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg shadow-md shadow-green-500/20 transform hover:scale-105 transition-all duration-300 ease-in-out"
            >
              Получить займ
            </button>
          </form>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center text-gray-500 text-sm">
            <div className="flex items-center justify-center gap-2">
                <CheckCircleIcon className="w-5 h-5 text-green-500"/>
                <span>Быстрое одобрение</span>
            </div>
             <div className="flex items-center justify-center gap-2">
                <CheckCircleIcon className="w-5 h-5 text-green-500"/>
                <span>Безопасное соединение</span>
            </div>
             <div className="flex items-center justify-center gap-2">
                <CheckCircleIcon className="w-5 h-5 text-green-500"/>
                <span>1000+ довольных клиентов</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;