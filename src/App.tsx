import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import HistoryPage from './pages/HistoryPage';
import { WordProvider } from './context/WordContext';
import Navigation from './components/Navigation';
export function App() {
  return <WordProvider>
      <div className="flex flex-col w-full min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100">
        <BrowserRouter>
          <div className="flex-1 w-full max-w-lg mx-auto pb-16">
            <Routes>
              <Route path="/home" element={<HomePage />} />
              <Route path="/history" element={<HistoryPage />} />
              <Route path="/" element={<Navigate to="/home" replace />} />
            </Routes>
          </div>
          <Navigation />
        </BrowserRouter>
      </div>
    </WordProvider>;
}