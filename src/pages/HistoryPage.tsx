import React from 'react';
import WordHistoryList from '../components/WordHistoryList';
import { useWord } from '../context/WordContext';
const HistoryPage: React.FC = () => {
  const {
    wordHistory
  } = useWord();
  return <div className="p-4 pt-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Word History
      </h1>
      {wordHistory.length === 0 ? <div className="text-center text-gray-500 p-8">
          <p>No words in your history yet.</p>
        </div> : <WordHistoryList words={wordHistory} />}
    </div>;
};
export default HistoryPage;