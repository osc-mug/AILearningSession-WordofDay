import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { BookOpenIcon, HistoryIcon } from 'lucide-react';
const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  return <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200">
      <div className="max-w-lg mx-auto flex justify-around">
        <button onClick={() => navigate('/home')} className={`flex flex-col items-center py-3 px-6 flex-1 ${location.pathname === '/home' ? 'text-blue-600' : 'text-gray-600'}`}>
          <BookOpenIcon size={24} />
          <span className="text-sm mt-1">Home</span>
        </button>
        <button onClick={() => navigate('/history')} className={`flex flex-col items-center py-3 px-6 flex-1 ${location.pathname === '/history' ? 'text-blue-600' : 'text-gray-600'}`}>
          <HistoryIcon size={24} />
          <span className="text-sm mt-1">History</span>
        </button>
      </div>
    </div>;
};
export default Navigation;