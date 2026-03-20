import type { Language } from '../types';
import { translations } from '../data/translations';

interface HomeScreenProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onStart: () => void;
}

function HomeScreen({ language, onLanguageChange, onStart }: HomeScreenProps) {
  const t = translations[language];
  const languages: { code: Language; name: string }[] = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी' },
    { code: 'ta', name: 'தமிழ்' },
    { code: 'bn', name: 'বাংলা' },
  ];

  return (
    <div className="screen home-screen">
      <div className="content">
        <div className="header-section">
          <div className="logo-container">
            <span className="flower-icon">🌸</span>
            <h1 className="app-title">{t.appTitle}</h1>
          </div>
          <p className="tagline">{t.tagline}</p>
        </div>

        <div className="language-section">
          <label className="section-label">{t.selectLanguage}</label>
          <div className="language-grid">
            {languages.map((lang) => (
              <button
                key={lang.code}
                className={`language-btn ${language === lang.code ? 'active' : ''}`}
                onClick={() => onLanguageChange(lang.code)}
              >
                {lang.name}
              </button>
            ))}
          </div>
        </div>

        <button className="primary-btn start-btn" onClick={onStart}>
          {t.startHealthCheck}
        </button>

        <div className="disclaimer">
          <p>This app provides general health information and is not a substitute for professional medical advice.</p>
        </div>
      </div>
    </div>
  );
}

export default HomeScreen;
