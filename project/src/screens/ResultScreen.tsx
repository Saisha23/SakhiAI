import { useState, useEffect } from 'react';
import type { Language, UserInput, BackendResult } from '../types';
import { translations } from '../data/translations';
import { analyzeSymptoms } from '../utils/api';

interface ResultScreenProps {
  language: Language;
  userInput: UserInput;
  onStartOver: () => void;
}

function ResultScreen({ language, userInput, onStartOver }: ResultScreenProps) {
  const t = translations[language];
  const [result, setResult] = useState<BackendResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const fetchResult = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await analyzeSymptoms(userInput);
      setResult(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to analyze symptoms';
      setError(errorMessage);
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResult();
  }, [userInput]);

  const handleRetry = () => {
    setRetryCount(retryCount + 1);
    fetchResult();
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'urgent':
        return '#DC2626';
      case 'moderate':
        return '#F59E0B';
      case 'normal':
        return '#10B981';
      default:
        return '#6B7280';
    }
  };

  const getUrgencyIcon = (urgency: string) => {
    switch (urgency) {
      case 'urgent':
        return '🔴';
      case 'moderate':
        return '🟡';
      case 'normal':
        return '🟢';
      default:
        return '⚪';
    }
  };

  const getUrgencyLabel = (urgency: string) => {
    switch (urgency) {
      case 'urgent':
        return t.urgentCare;
      case 'moderate':
        return t.needsAttention;
      case 'normal':
        return t.normalCare;
      default:
        return '';
    }
  };

  const downloadReport = () => {
    if (!result) return;

    const report = {
      timestamp: new Date().toISOString(),
      language,
      analysis: result,
    };

    const element = document.createElement('a');
    element.setAttribute(
      'href',
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(report, null, 2))
    );
    element.setAttribute('download', `health-report-${Date.now()}.json`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (loading) {
    return (
      <div className="screen result-screen">
        <div className="content">
          <div className="loading-container">
            <div className="spinner"></div>
            <p className="loading-text">Analyzing your symptoms...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="screen result-screen">
        <div className="content">
          <div className="error-container">
            <div className="error-icon">⚠️</div>
            <h2 className="error-title">Unable to Analyze</h2>
            <p className="error-message">{error}</p>
            <div className="error-help">
              <p className="error-help-title">How to fix:</p>
              <ul className="error-help-list">
                <li>Check that your backend server is running on port 8000</li>
                <li>Verify the API_URL environment variable is set correctly</li>
                <li>Check your internet connection</li>
              </ul>
            </div>
            <div className="error-buttons">
              <button className="primary-btn" onClick={handleRetry}>
                {retryCount > 0 ? 'Retry Again' : 'Retry'}
              </button>
              <button className="secondary-btn" onClick={onStartOver}>
                Start Over
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!result) {
    return null;
  }

  return (
    <div className="screen result-screen">
      <div className="content">
        <div className="result-header">
          <div
            className="urgency-badge"
            style={{ backgroundColor: getUrgencyColor(result.urgency) }}
          >
            <span className="urgency-icon">{getUrgencyIcon(result.urgency)}</span>
            <span className="urgency-text">{getUrgencyLabel(result.urgency)}</span>
          </div>

          <div className="score-display">
            <div className="score-value">{result.score}</div>
            <div className="score-label">Risk Score</div>
          </div>
        </div>

        <section className="result-card summary-card">
          <h3 className="card-title">Summary</h3>
          <p className="card-text">{result.summary}</p>
        </section>

        <section className="result-card why-card">
          <h3 className="card-title">Why This Matters</h3>
          <p className="card-text">{result.why}</p>
        </section>

        {result.possible_conditions && result.possible_conditions.length > 0 && (
          <section className="result-card conditions-card">
            <h3 className="card-title">Possible Conditions</h3>
            <div className="conditions-list">
              {result.possible_conditions.map((condition, index) => (
                <span key={index} className="condition-tag">
                  {condition}
                </span>
              ))}
            </div>
          </section>
        )}

        <section className="result-card recommendations-card">
          <h3 className="card-title">Recommendations</h3>
          <ul className="recommendations-list">
            {result.recommendations.map((rec, index) => (
              <li key={index} className="recommendation-item">
                <span className="rec-icon">✓</span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="result-card doctor-card">
          <h3 className="card-title">When to See a Doctor</h3>
          <p className="card-text doctor-text">{result.when_to_see_doctor}</p>
        </section>

        <div className="action-buttons">
          <button className="secondary-btn" onClick={downloadReport}>
            📥 Save Report
          </button>
          <button className="secondary-btn">
            🏥 Find Clinic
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
