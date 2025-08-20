import React, { useState } from 'react';
import { VolumeIcon, RefreshCwIcon } from 'lucide-react';
import { Word } from '../context/WordContext';
interface DailyWordCardProps {
  word: Word;
  onRefresh: () => void;
}
const DailyWordCard: React.FC<DailyWordCardProps> = ({
  word,
  onRefresh
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const playPronunciation = () => {
    setIsPlaying(true);
    // Simulate playing pronunciation
    const utterance = new SpeechSynthesisUtterance(word.word);
    utterance.rate = 0.9;
    utterance.onend = () => {
      setIsPlaying(false);
    };
    window.speechSynthesis.speak(utterance);
  };
  return <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-xl">
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6">
        <div className="flex justify-between items-center">
          <h2 className="text-sm font-medium text-blue-100">WORD OF THE DAY</h2>
          <button onClick={onRefresh} className="text-white hover:bg-white/10 p-2 rounded-full transition-colors" aria-label="Get new word">
            <RefreshCwIcon size={20} />
          </button>
        </div>
        <div className="flex justify-between items-center mt-4">
          <h1 className="text-4xl font-bold text-white">{word.word}</h1>
          <button onClick={playPronunciation} disabled={isPlaying} className={`p-3 rounded-full ${isPlaying ? 'bg-white/30' : 'bg-white/20 hover:bg-white/30'} transition-colors`} aria-label="Listen to pronunciation">
            <VolumeIcon size={24} className="text-white" />
          </button>
        </div>
      </div>
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Definition
          </h3>
          <p className="text-gray-700">{word.definition}</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Example</h3>
          <p className="text-gray-600 italic">{word.example}</p>
        </div>
      </div>
    </div>;
};
export default DailyWordCard;