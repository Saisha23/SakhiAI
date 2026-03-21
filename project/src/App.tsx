import { useState } from 'react';
import type { UserInput, Language } from './types';
import HomeScreen from './screens/HomeScreen';
import PregnancyCheckScreen from './screens/PregnancyCheckScreen';
import BodySelectionScreen from './screens/BodySelectionScreen';
import SymptomSelectionScreen from './screens/SymptomSelectionScreen';
import ResultScreen from './screens/ResultScreen';
import { generateResult } from './utils/resultEngine';
import { generatePDF } from './utils/pdfGenerator';
import './App.css';

type Screen = 'home' | 'pregnancy' | 'body' | 'symptoms' | 'result';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [userInput, setUserInput] = useState<UserInput>({
    language: 'en',
    isPregnant: null,
    selectedBodyPart: null,
    selectedSymptoms: [],
    additionalNotes: ''
  });

  const updateInput = (updates: Partial<UserInput>) => {
    setUserInput(prev => ({ ...prev, ...updates }));
  };

  const goToScreen = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const resetApp = () => {
    setUserInput({
      language: userInput.language,
      isPregnant: null,
      selectedBodyPart: null,
      selectedSymptoms: [],
      additionalNotes: ''
    });
    setCurrentScreen('home');
  };

  const handleDownloadReport = () => {
    const result = generateResult(userInput, userInput.language);
    const timestamp = new Date().toISOString().slice(0, 10);
    generatePDF(userInput.language, userInput, result, `SakhiAI-Report-${timestamp}.html`);
  };

  const handleLocateNearestClinic = () => {
    window.open('https://www.google.com/maps/search/nearest+clinic/', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="app">
      {currentScreen === 'home' && (
        <HomeScreen
          language={userInput.language}
          onLanguageChange={(lang: Language) => updateInput({ language: lang })}
          onStart={() => goToScreen('pregnancy')}
        />
      )}
      {currentScreen === 'pregnancy' && (
        <PregnancyCheckScreen
          language={userInput.language}
          onSelect={(isPregnant: boolean) => {
            updateInput({ isPregnant });
            goToScreen('body');
          }}
          onBack={() => goToScreen('home')}
        />
      )}
      {currentScreen === 'body' && (
        <BodySelectionScreen
          language={userInput.language}
          onSelect={(bodyPart) => {
            updateInput({ selectedBodyPart: bodyPart });
            goToScreen('symptoms');
          }}
          onBack={() => goToScreen('pregnancy')}
        />
      )}
      {currentScreen === 'symptoms' && (
        <SymptomSelectionScreen
          language={userInput.language}
          bodyPart={userInput.selectedBodyPart!}
          selectedSymptoms={userInput.selectedSymptoms}
          additionalNotes={userInput.additionalNotes}
          onSymptomsChange={(symptoms) => updateInput({ selectedSymptoms: symptoms })}
          onNotesChange={(notes) => updateInput({ additionalNotes: notes })}
          onContinue={() => goToScreen('result')}
          onBack={() => goToScreen('body')}
        />
      )}
      {currentScreen === 'result' && (
        <ResultScreen
          language={userInput.language}
          userInput={userInput}
          onStartOver={resetApp}
          onDownloadReport={handleDownloadReport}
          onLocateNearestClinic={handleLocateNearestClinic}
        />
      )}
    </div>
  );
}

export default App;
