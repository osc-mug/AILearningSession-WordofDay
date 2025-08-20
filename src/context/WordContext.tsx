import React, { useEffect, useState, createContext, useContext } from 'react';
// Sample word data
const sampleWords = [{
  id: '1',
  word: 'Ephemeral',
  definition: 'Lasting for a very short time.',
  example: 'The ephemeral nature of cherry blossoms makes them more precious.',
  date: new Date().toISOString()
}, {
  id: '2',
  word: 'Serendipity',
  definition: 'The occurrence of events by chance in a happy or beneficial way.',
  example: 'Finding that rare book was pure serendipity.',
  date: new Date(Date.now() - 86400000).toISOString() // Yesterday
}, {
  id: '3',
  word: 'Eloquent',
  definition: 'Fluent or persuasive in speaking or writing.',
  example: 'Her eloquent speech moved the entire audience.',
  date: new Date(Date.now() - 172800000).toISOString() // 2 days ago
}, {
  id: '4',
  word: 'Resilience',
  definition: 'The capacity to recover quickly from difficulties; toughness.',
  example: 'The resilience of the human spirit is remarkable.',
  date: new Date(Date.now() - 259200000).toISOString() // 3 days ago
}, {
  id: '5',
  word: 'Mellifluous',
  definition: 'Sweet or musical; pleasant to hear.',
  example: 'The mellifluous tones of the flute filled the room.',
  date: new Date(Date.now() - 345600000).toISOString() // 4 days ago
}, {
  id: '6',
  word: 'Quintessential',
  definition: 'Representing the most perfect or typical example of a quality or class.',
  example: 'She was the quintessential English rose.',
  date: new Date(Date.now() - 432000000).toISOString() // 5 days ago
}, {
  id: '7',
  word: 'Ubiquitous',
  definition: 'Present, appearing, or found everywhere.',
  example: 'Mobile phones are now ubiquitous in modern life.',
  date: new Date(Date.now() - 518400000).toISOString() // 6 days ago
}];
// More words for random selection
const additionalWords = [{
  id: '8',
  word: 'Pernicious',
  definition: 'Having a harmful effect, especially in a gradual or subtle way.',
  example: 'The pernicious effects of corruption were felt throughout society.'
}, {
  id: '9',
  word: 'Sagacious',
  definition: 'Having or showing keen mental discernment and good judgment; wise.',
  example: 'Her sagacious advice helped me make the right decision.'
}, {
  id: '10',
  word: 'Voracious',
  definition: 'Having a very eager approach to an activity; hungry.',
  example: 'She has a voracious appetite for learning.'
}, {
  id: '11',
  word: 'Ineffable',
  definition: 'Too great or extreme to be expressed or described in words.',
  example: 'The ineffable beauty of the night sky left me speechless.'
}, {
  id: '12',
  word: 'Sycophant',
  definition: 'A person who acts obsequiously toward someone important in order to gain advantage.',
  example: 'He surrounded himself with sycophants who never challenged his ideas.'
}];
export interface Word {
  id: string;
  word: string;
  definition: string;
  example: string;
  date?: string;
}
interface WordContextType {
  dailyWord: Word | null;
  wordHistory: Word[];
  refreshWord: () => void;
}
const WordContext = createContext<WordContextType | undefined>(undefined);
export const WordProvider: React.FC<{
  children: React.ReactNode;
}> = ({
  children
}) => {
  const [wordHistory, setWordHistory] = useState<Word[]>([]);
  const [dailyWord, setDailyWord] = useState<Word | null>(null);
  // Load history from local storage
  useEffect(() => {
    const storedHistory = localStorage.getItem('wordHistory');
    if (storedHistory) {
      setWordHistory(JSON.parse(storedHistory));
    } else {
      // Initialize with sample data if no history exists
      setWordHistory(sampleWords);
      localStorage.setItem('wordHistory', JSON.stringify(sampleWords));
    }
  }, []);
  // Save history to local storage whenever it changes
  useEffect(() => {
    if (wordHistory.length > 0) {
      localStorage.setItem('wordHistory', JSON.stringify(wordHistory));
    }
  }, [wordHistory]);
  // Get a new word that hasn't been used before
  const getNewWord = () => {
    const usedWordIds = wordHistory.map(w => w.id);
    const availableWords = [...additionalWords].filter(w => !usedWordIds.includes(w.id));
    if (availableWords.length === 0) {
      // If all words have been used, create a new random word
      const randomIndex = Math.floor(Math.random() * additionalWords.length);
      const newWord = {
        ...additionalWords[randomIndex],
        id: `new-${Date.now()}`,
        date: new Date().toISOString()
      };
      return newWord;
    }
    const randomIndex = Math.floor(Math.random() * availableWords.length);
    const newWord = {
      ...availableWords[randomIndex],
      date: new Date().toISOString()
    };
    return newWord;
  };
  // Set the daily word on initial load
  useEffect(() => {
    const today = new Date().toDateString();
    const lastWordDate = wordHistory.length > 0 ? new Date(wordHistory[0].date || '').toDateString() : '';
    // If we already have a word for today, use it
    if (lastWordDate === today && wordHistory.length > 0) {
      setDailyWord(wordHistory[0]);
    } else {
      // Otherwise get a new word
      const newWord = getNewWord();
      setDailyWord(newWord);
      setWordHistory(prev => [newWord, ...prev]);
    }
  }, []);
  // Function to refresh the daily word
  const refreshWord = () => {
    const newWord = getNewWord();
    setDailyWord(newWord);
    setWordHistory(prev => [newWord, ...prev]);
  };
  return <WordContext.Provider value={{
    dailyWord,
    wordHistory,
    refreshWord
  }}>
      {children}
    </WordContext.Provider>;
};
export const useWord = () => {
  const context = useContext(WordContext);
  if (context === undefined) {
    throw new Error('useWord must be used within a WordProvider');
  }
  return context;
};