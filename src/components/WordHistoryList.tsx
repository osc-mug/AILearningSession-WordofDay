import React from 'react';
import { Word } from '../context/WordContext';
import { formatDate } from '../utils/dateUtils';
interface WordHistoryListProps {
  words: Word[];
}
const WordHistoryList: React.FC<WordHistoryListProps> = ({
  words
}) => {
  return <div className="space-y-4">
      {words.map((word, index) => <div key={word.id} className={`p-5 rounded-xl shadow-sm ${index % 2 === 0 ? 'bg-white' : 'bg-blue-50'}`}>
          <div className="flex justify-between items-start">
            <h3 className="text-xl font-bold text-gray-800">{word.word}</h3>
            {word.date && <span className="text-xs text-gray-500">
                {formatDate(word.date)}
              </span>}
          </div>
          <p className="text-gray-700 mt-2">{word.definition}</p>
          <p className="text-gray-600 italic mt-2 text-sm">{word.example}</p>
        </div>)}
    </div>;
};
export default WordHistoryList;