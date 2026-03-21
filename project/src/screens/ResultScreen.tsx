import type { Language, UserInput } from '../types';
import { translations } from '../data/translations';
import { generateResult } from '../utils/resultEngine';

interface ResultScreenProps {
  language: Language;
  userInput: UserInput;
  onStartOver: () => void;
  onDownloadReport?: () => void;
  onLocateNearestClinic?: () => void;
}

function ResultScreen({
  language,
  userInput,
  onStartOver,
  onDownloadReport,
  onLocateNearestClinic
}: ResultScreenProps) {
  const t = translations[language];
  const result = generateResult(userInput, language);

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

  const getRiskLevel = (score: number) => {
    if (score >= 70) return t.riskHigh;
    if (score >= 40) return t.riskModerate;
    return t.riskLow;
  };

  return (
    <div className="screen result-screen">
      <div className="content">
        {/* Header with urgency badge */}
        <div className="result-header">
          <div
            className="urgency-badge"
            style={{ backgroundColor: getUrgencyColor(result.urgency) }}
          >
            {getUrgencyLabel(result.urgency)}
          </div>
        </div>

        {/* Progress bar and risk score */}
        <div className="result-metrics">
          <div className="metric-card">
            <div className="metric-label">{t.riskScore}</div>
            <div className="metric-bar">
              <div
                className="metric-progress"
                style={{
                  width: `${result.riskScore}%`,
                  backgroundColor: getUrgencyColor(result.urgency)
                }}
              />
            </div>
            <div className="metric-value">{result.riskScore}/100 - {getRiskLevel(result.riskScore)}</div>
          </div>
        </div>

        {/* Condition tags */}
        {result.conditionTags.length > 0 && (
          <div className="tags-container">
            {result.conditionTags.map((tag, index) => (
              <span key={index} className="condition-tag">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Pregnancy alert if applicable */}
        {result.hasPregnancyAlert && (
          <div className="pregnancy-alert">
            <div className="alert-icon">⚠️</div>
            <div className="alert-content">
              <div className="alert-title">{t.pregnancyAlert}</div>
              <div className="alert-text">{t.pregnancyWarning}</div>
            </div>
          </div>
        )}

        {/* Main result sections */}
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

          {/* Highlighted "When to see doctor" section */}
          <section className="result-section doctor-section">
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

        {/* Action buttons - Try Again and Download Report */}
        <div className="action-buttons">
          <button className="secondary-btn try-again-btn" onClick={onStartOver}>
            {t.tryAgain}
          </button>
          <button className="secondary-btn download-btn" onClick={onDownloadReport}>
            {t.downloadReport}
          </button>
          {result.urgency === 'urgent' && (
            <button className="secondary-btn clinic-btn" onClick={onLocateNearestClinic}>
              {t.locateNearestClinic}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ResultScreen;
