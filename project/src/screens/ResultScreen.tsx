import type { Language, UserInput } from '../types';
import { translations } from '../data/translations';
import { generateResult } from '../utils/resultEngine';

interface ResultScreenProps {
  language: Language;
  userInput: UserInput;
  onStartOver: () => void;
}

function ResultScreen({ language, userInput, onStartOver }: ResultScreenProps) {
  const t = translations[language];
  const result = generateResult(userInput);

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'urgent': return '#EF4444';
      case 'attention': return '#F59E0B';
      case 'normal': return '#10B981';
      default: return '#6B7280';
    }
  };

  const getUrgencyLabel = (urgency: string) => {
    switch (urgency) {
      case 'urgent': return t.urgentCare;
      case 'attention': return t.needsAttention;
      case 'normal': return t.normalCare;
      default: return '';
    }
  };

  return (
    <div className="screen result-screen">
      <div className="content">
        <div className="result-header">
          <div
            className="urgency-badge"
            style={{ backgroundColor: getUrgencyColor(result.urgency) }}
          >
            {getUrgencyLabel(result.urgency)}
          </div>
        </div>

        <div className="result-sections">
          <section className="result-section">
            <h3 className="section-title">{t.whyThisMatters}</h3>
            <p className="section-text">{result.explanation}</p>
          </section>

          <section className="result-section">
            <h3 className="section-title">{t.recommendations}</h3>
            <ul className="recommendation-list">
              {result.recommendations.map((rec, index) => (
                <li key={index} className="recommendation-item">
                  {rec}
                </li>
              ))}
            </ul>
          </section>

          <section className="result-section">
            <h3 className="section-title">{t.whenToSeeDoctor}</h3>
            <p className="section-text doctor-advice">{result.doctorAdvice}</p>
          </section>

          <section className="result-section">
            <h3 className="section-title">{t.preventiveScreenings}</h3>
            <ul className="recommendation-list">
              {result.preventiveScreenings.map((screening, index) => (
                <li key={index} className="recommendation-item">
                  {screening}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="action-buttons">
          <button className="secondary-btn save-btn">
            {t.saveReport}
          </button>
          <button className="secondary-btn clinic-btn">
            {t.findClinic}
          </button>
        </div>

        <button className="primary-btn start-over-btn" onClick={onStartOver}>
          {t.startOver}
        </button>
      </div>
    </div>
  );
}

export default ResultScreen;
