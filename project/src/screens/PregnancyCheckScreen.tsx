import type { Language } from '../types';
import { translations } from '../data/translations';

interface PregnancyCheckScreenProps {
  language: Language;
  onSelect: (isPregnant: boolean) => void;
  onBack: () => void;
}

function PregnancyCheckScreen({ language, onSelect, onBack }: PregnancyCheckScreenProps) {
  const t = translations[language];

  return (
    <div className="screen pregnancy-screen">
      <div className="content">
        <button className="back-btn" onClick={onBack}>
          ← {t.backBtn}
        </button>

        <div className="question-section">
          <h2 className="question-title">{t.areYouPregnant}</h2>

          <div className="choice-buttons">
            <button
              className="choice-btn yes-btn"
              onClick={() => onSelect(true)}
            >
              <span className="choice-icon">✓</span>
              <span className="choice-text">{t.yes}</span>
            </button>

            <button
              className="choice-btn no-btn"
              onClick={() => onSelect(false)}
            >
              <span className="choice-icon">✗</span>
              <span className="choice-text">{t.no}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PregnancyCheckScreen;
