
import React, { useState, useEffect } from 'react';
import { BrainCircuitIcon } from './icons/BrainCircuitIcon';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: 'pqc' | 'neurogenetics' | 'patent') => void;
}

const navItems = [
  { id: 'pqc', label: 'PQC & ADA' },
  { id: 'neurogenetics', label: 'Neurogenetics' },
  { id: 'patent', label: 'Patent & Tech' },
];

export const Header: React.FC<HeaderProps> = ({ activeSection, setActiveSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-gray-900/80 backdrop-blur-lg shadow-indigo-500/20 shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <BrainCircuitIcon className="w-8 h-8 text-indigo-400"/>
            <span className="text-xl font-bold text-white hidden sm:block">Neuro-PQC Framework</span>
          </div>
          <nav className="flex items-center space-x-2 sm:space-x-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id as 'pqc' | 'neurogenetics' | 'patent')}
                className={`px-3 py-2 rounded-md text-sm sm:text-base font-medium transition-colors duration-200 ${
                  activeSection === item.id
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};
