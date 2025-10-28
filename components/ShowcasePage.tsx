import React, { useState, useMemo, useEffect } from 'react';
import type { MfoOffer } from '../types';
import MfoCard from './MfoCard';
import { ChevronUpIcon, ChevronDownIcon, ArrowLeftIcon } from './icons';
import { motion } from 'framer-motion';

type SortKey = 'approvalChance' | 'maxAmount' | 'term';
type SortDirection = 'ascending' | 'descending';

interface SortConfig {
  key: SortKey;
  direction: SortDirection;
}

interface ShowcasePageProps {
  onBack: () => void;
}

const ShowcasePage: React.FC<ShowcasePageProps> = ({ onBack }) => {
  const [offers, setOffers] = useState<MfoOffer[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'approvalChance', direction: 'descending' });

  useEffect(() => {
    const fetchOffers = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch('https://api.we.itfinance.online/v1/website-shopwindow-offers?website_id=4001&shopwindow_type=of-list-suc');
        if (!response.ok) {
          throw new Error(`Ошибка сети: ${response.status}`);
        }
        const data = await response.json();

        if (!data || !Array.isArray(data.items)) {
          throw new Error('Некорректная структура ответа API');
        }
        
        const mappedOffers: MfoOffer[] = data.items
          .map((item: any, index: number): MfoOffer | null => {
            if (!item?.offer) {
              return null;
            }
            
            const approvalChance = 90 + Math.floor(Math.random() * 9);

            const maxTerm = item.offer.loan_term_to;
            const termString = maxTerm ? `до ${maxTerm} дней` : 'до 30 дней';

            const dailyRate = parseFloat(item.offer.daily_percentage_min);
            const rateString = dailyRate === 0 ? 'Первый займ 0%' : `от ${item.offer.daily_percentage_min}% в день`;

            return {
              id: item.order || index + 1,
              name: item.offer.product_name,
              logoUrl: item.offer.image_link,
              maxAmount: parseInt(item.offer.amount_max, 10),
              term: termString,
              rate: rateString,
              approvalChance: approvalChance,
              applyUrl: item.link,
            };
          })
          .filter((offer): offer is MfoOffer => offer !== null);

        setOffers(mappedOffers);
      } catch (e: any) {
        console.error("Failed to fetch MFO offers:", e);
        setError(e.message || 'Произошла ошибка при загрузке предложений.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchOffers();
  }, []);


  const parseTermInDays = (term: string): number => {
    const numberMatch = term.match(/\d+/);
    if (!numberMatch) return 0;
    const number = parseInt(numberMatch[0], 10);
    if (term.includes('недел')) {
      return number * 7;
    }
    return number;
  };

  const sortedOffers = useMemo(() => {
    const sortableItems = [...offers];
    if (sortConfig.key) {
      sortableItems.sort((a, b) => {
        let aValue: number;
        let bValue: number;

        if (sortConfig.key === 'term') {
            aValue = parseTermInDays(a.term);
            bValue = parseTermInDays(b.term);
        } else {
            aValue = a[sortConfig.key] as number;
            bValue = b[sortConfig.key] as number;
        }

        if (aValue < bValue) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [offers, sortConfig]);

  const requestSort = (key: SortKey) => {
    let newDirection: SortDirection = sortConfig.direction;

    if (key === sortConfig.key) {
      newDirection = sortConfig.direction === 'ascending' ? 'descending' : 'ascending';
    } else {
      newDirection = (key === 'term') ? 'ascending' : 'descending';
    }
    setSortConfig({ key, direction: newDirection });
  };
  
  const getSortIcon = (key: SortKey) => {
    if (sortConfig.key !== key) {
        return null;
    }
    if (sortConfig.direction === 'ascending') {
        return <ChevronUpIcon className="w-4 h-4 ml-2" />;
    }
    return <ChevronDownIcon className="w-4 h-4 ml-2" />;
  };
  
  const sortButtons: { key: SortKey; label: string }[] = [
      { key: 'approvalChance', label: 'Вероятность' },
      { key: 'maxAmount', label: 'Сумма' },
      { key: 'term', label: 'Срок' }
  ];

  if (isLoading) {
    return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="animate-pulse text-gray-700 text-xl">Загрузка предложений...</div>
        </div>
    );
  }

  if (error) {
      return (
          <div className="flex justify-center items-center min-h-screen">
              <div className="text-center text-red-500">
                  <h2 className="text-2xl font-bold mb-2">Ошибка!</h2>
                  <p>{error}</p>
              </div>
          </div>
      );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-green-600 text-white p-4 rounded-xl shadow-lg mb-8 text-center">
            <h2 className="text-2xl font-bold animate-pulse">🎉 Распродажа 11.11 🎉</h2>
            <p className="text-md">Лучшие условия только сегодня!</p>
        </div>

        <div className="mb-12">
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center">Отличный выбор!</h1>
            <div className="mt-6">
              <button
                onClick={onBack}
                aria-label="Вернуться на главную"
                className="text-green-600 hover:text-green-700 transition-colors duration-200 flex items-center gap-2 text-md font-medium group"
              >
                <ArrowLeftIcon className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" />
                <span>На главную</span>
              </button>
              <p className="mt-4 text-lg text-gray-600">Вот лучшие предложения, подобранные для вас:</p>
            </div>
        </div>
        
        <div className="flex justify-center items-baseline flex-nowrap gap-2 mb-8">
            <span className="text-gray-500 text-sm sm:text-base whitespace-nowrap">Сортировать по:</span>
            {sortButtons.map(({ key, label }) => {
                const isActive = sortConfig.key === key;
                return (
                    <button
                        key={key}
                        onClick={() => requestSort(key)}
                        aria-label={`Sort by ${label}`}
                        className={`px-3 py-2 text-sm font-medium rounded-lg flex items-center justify-center transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-green-500 ${
                            isActive
                            ? 'bg-green-600 text-white shadow'
                            : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                        }`}
                    >
                        {label}
                        {isActive && getSortIcon(key)}
                    </button>
                )
            })}
        </div>

        {sortedOffers.length > 0 ? (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sortedOffers.map((offer) => (
                 <motion.div
                    key={offer.id}
                    layout="position"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  >
                    <MfoCard offer={offer} />
                  </motion.div>
              ))}
            </motion.div>
        ) : (
            <div className="text-center text-gray-500 mt-12">
                <p className="text-lg">К сожалению, подходящих предложений не найдено.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default ShowcasePage;