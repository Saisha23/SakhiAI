import { useState } from 'react';
import type { UserInput, Language } from './types';
import HomeScreen from './screens/HomeScreen';
import PregnancyCheckScreen from './screens/PregnancyCheckScreen';
import BodySelectionScreen from './screens/BodySelectionScreen';
import SymptomSelectionScreen from './screens/SymptomSelectionScreen';
import ResultScreen from './screens/ResultScreen';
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
        />
      )}
    </div>
  );
}

export default App;
