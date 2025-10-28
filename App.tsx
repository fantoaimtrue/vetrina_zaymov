import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import ShowcasePage from './components/ShowcasePage';

const App: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFormSubmit = () => {
    setIsSubmitted(true);
  };

  const handleBackToMain = () => {
    setIsSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 font-sans overflow-x-hidden">
      <div className="relative z-10">
        {!isSubmitted ? (
          <LandingPage onSubmit={handleFormSubmit} />
        ) : (
          <ShowcasePage onBack={handleBackToMain} />
        )}
      </div>
    </div>
  );
};

export default App;