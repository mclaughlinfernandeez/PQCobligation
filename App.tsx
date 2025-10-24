
import React, { useState } from 'react';
import { Header } from './components/Header';
import { PQCSection } from './components/PQCSection';
import { NeurogeneticsSection } from './components/NeurogeneticsSection';
import { PatentSection } from './components/PatentSection';
import { ChatModal } from './components/ChatModal';
import { ChatIcon } from './components/icons/ChatIcon';
import { FRAMEWORK_CONTEXT } from './constants';

type Section = 'pqc' | 'neurogenetics' | 'patent';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>('pqc');
  const [isChatOpen, setIsChatOpen] = useState(false);

  const renderSection = () => {
    switch (activeSection) {
      case 'pqc':
        return <PQCSection />;
      case 'neurogenetics':
        return <NeurogeneticsSection />;
      case 'patent':
        return <PatentSection />;
      default:
        return <PQCSection />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-300 font-sans antialiased">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="container mx-auto px-4 py-8 pt-24">
        {renderSection()}
      </main>

      <button
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-4 shadow-lg transform transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
        aria-label="Open AI Assistant"
      >
        <ChatIcon className="w-8 h-8" />
      </button>

      {isChatOpen && (
        <ChatModal
          onClose={() => setIsChatOpen(false)}
          systemInstruction={FRAMEWORK_CONTEXT}
        />
      )}
    </div>
  );
};

export default App;
