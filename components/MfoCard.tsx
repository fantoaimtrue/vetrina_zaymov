import React from 'react';
import type { MfoOffer } from '../types';
import { WalletIcon } from './icons';

interface MfoCardProps {
  offer: MfoOffer;
}

const MfoCard: React.FC<MfoCardProps> = ({ offer }) => {
  return (
    <div className="relative bg-white rounded-2xl p-6 border border-gray-200 shadow-md hover:shadow-lg hover:border-green-400 transition-all duration-300 transform hover:-translate-y-1 flex flex-col overflow-hidden">
        <div className="absolute top-0 right-0 bg-green-600 text-white text-xs font-bold px-4 py-1 rounded-bl-xl animate-subtle-pulse">
            11.11
        </div>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900">{offer.name}</h3>
            <p className="text-sm text-gray-500">Вероятность одобрения</p>
            <div className="w-full bg-gray-200 rounded-full h-2.5 mt-1">
                <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${offer.approvalChance}%` }}></div>
            </div>
            <p className="text-right text-xs font-semibold text-gray-800 mt-1">{offer.approvalChance}%</p>
        </div>
        <img src={offer.logoUrl} alt={`${offer.name} logo`} className="w-16 h-16 rounded-full border-2 border-gray-200 ml-4" />
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm mb-6 flex-grow">
        <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-gray-500">Сумма</p>
            <p className="text-gray-900 font-semibold">до {offer.maxAmount.toLocaleString('ru-RU')} ₽</p>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-gray-500">Срок</p>
            <p className="text-gray-900 font-semibold">{offer.term}</p>
        </div>
         <div className="bg-gray-50 p-3 rounded-lg col-span-2">
            <p className="text-gray-500">Ставка</p>
            <p className="text-gray-900 font-semibold">{offer.rate}</p>
        </div>
      </div>
      
      <a
        href={offer.applyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto w-full flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300"
      >
        <WalletIcon className="w-5 h-5 mr-2" />
        Подать заявку
      </a>
    </div>
  );
};

export default MfoCard;