import type { Language, BodyPart } from '../types';
import { translations } from '../data/translations';
import { bodyAreas } from '../data/symptoms';
import { getSymptomName } from '../data/symptomTranslations';

interface SymptomSelectionScreenProps {
  language: Language;
  bodyPart: BodyPart;
  selectedSymptoms: string[];
  additionalNotes: string;
  onSymptomsChange: (symptoms: string[]) => void;
  onNotesChange: (notes: string) => void;
  onContinue: () => void;
  onBack: () => void;
}

function SymptomSelectionScreen({
  language,
  bodyPart,
  selectedSymptoms,
  additionalNotes,
  onSymptomsChange,
  onNotesChange,
  onContinue,
  onBack
}: SymptomSelectionScreenProps) {
  const t = translations[language];
  const area = bodyAreas.find(a => a.id === bodyPart);

  const toggleSymptom = (symptomId: string) => {
    if (selectedSymptoms.includes(symptomId)) {
      onSymptomsChange(selectedSymptoms.filter(id => id !== symptomId));
    } else {
      onSymptomsChange([...selectedSymptoms, symptomId]);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'serious': return '#EF4444';
      case 'moderate': return '#F59E0B';
      case 'mild': return '#10B981';
      default: return '#6B7280';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'serious': return '🔴';
      case 'moderate': return '🟡';
      case 'mild': return '🟢';
      default: return '⚪';
    }
  };

  return (
    <div className="screen symptom-selection-screen">
      <div className="content">
        <button className="back-btn" onClick={onBack}>
          ← {t.backBtn}
        </button>

        <div className="question-section">
          <h2 className="question-title">{t.selectSymptoms}</h2>
          <p className="subtitle">{t.areaLabel}: {area ? t[area.id as keyof typeof t] || area.name : ''}</p>

          <div className="symptoms-list">
            {area?.symptoms.map(symptom => (
              <button
                key={symptom.id}
                className={`symptom-btn ${selectedSymptoms.includes(symptom.id) ? 'selected' : ''}`}
                onClick={() => toggleSymptom(symptom.id)}
                style={{
                  borderColor: selectedSymptoms.includes(symptom.id)
                    ? getSeverityColor(symptom.severity)
                    : '#E5E7EB'
                }}
              >
                <span className="symptom-icon">{getSeverityIcon(symptom.severity)}</span>
                <span className="symptom-name">{getSymptomName(symptom.id, language)}</span>
                {selectedSymptoms.includes(symptom.id) && (
                  <span className="check-icon">✓</span>
                )}
              </button>
            ))}
          </div>

          <div className="notes-section">
            <label className="section-label">{t.additionalNotes}</label>
            <textarea
              className="notes-input"
              value={additionalNotes}
              onChange={(e) => onNotesChange(e.target.value)}
              placeholder={t.describeSymptoms}
              rows={4}
            />
          </div>

          <button
            className="primary-btn continue-btn"
            onClick={onContinue}
            disabled={selectedSymptoms.length === 0}
          >
            {t.getResults}
          </button>
        </div>
      </div>
    </div>
  );
}

export default SymptomSelectionScreen;
