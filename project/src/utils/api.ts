import type { UserInput, BackendResult } from '../types';

const API_BASE_URL = 'http://127.0.0.1:8000';

export async function analyzeSymptoms(userInput: UserInput): Promise<BackendResult> {
  const requestBody = {
    language: userInput.language,
    is_pregnant: userInput.isPregnant,
    symptoms: userInput.selectedSymptoms,
    text: userInput.additionalNotes,
  };

  const response = await fetch(`${API_BASE_URL}/analyze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.detail || 'Failed to analyze symptoms');
  }

  const data = await response.json();
  return data as BackendResult;
}
