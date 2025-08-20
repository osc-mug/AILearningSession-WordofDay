import React from 'react';
import DailyWordCard from '../components/DailyWordCard';
import { useWord } from '../context/WordContext';
const HomePage: React.FC = () => {
  const {
    dailyWord,
    refreshWord
  } = useWord();
  if (!dailyWord) {
    return <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>;
  }
  return <div className="p-4 pt-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Word of the Day
      </h1>
      <DailyWordCard word={dailyWord} onRefresh={refreshWord} />
      <div className="mt-8 text-center text-gray-500 text-sm">
        <p>Tap the sound icon to hear pronunciation</p>
      </div>
    </div>;
};
export default HomePage;