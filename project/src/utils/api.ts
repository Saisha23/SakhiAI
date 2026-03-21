import type { UserInput, BackendResult } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
const USE_MOCK_MODE = process.env.REACT_APP_USE_MOCK === 'true';

// Mock response for testing when backend is unavailable
function generateMockResponse(userInput: UserInput): BackendResult {
  const riskScore = Math.floor(Math.random() * 8) + 1;
  const urgencyMap = riskScore <= 3 ? 'normal' : riskScore <= 6 ? 'moderate' : 'urgent';

  return {
    urgency: urgencyMap as any,
    score: riskScore,
    summary: 'Health assessment completed. Your symptoms have been analyzed.',
    why: 'This assessment helps identify potential health concerns and recommend appropriate care.',
    recommendations: [
      'Get adequate rest and sleep',
      'Stay hydrated throughout the day',
      'Monitor symptoms regularly',
      'Maintain a balanced diet',
    ],
    possible_conditions: ['Fatigue', 'Stress'],
    when_to_see_doctor: 'See a doctor if symptoms persist for more than a few days or worsen.',
  };
}

export async function analyzeSymptoms(userInput: UserInput): Promise<BackendResult> {
  const requestBody = {
    language: userInput.language,
    is_pregnant: userInput.isPregnant,
    symptoms: userInput.selectedSymptoms,
    text: userInput.additionalNotes,
  };

  // Mock mode for testing
  if (USE_MOCK_MODE) {
    console.log('[SakhiAI] Mock mode enabled - returning test response');
    return generateMockResponse(userInput);
  }

  try {
    console.log('[SakhiAI] Sending request to:', `${API_BASE_URL}/analyze`);
    
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000); // 15 second timeout

    const response = await fetch(`${API_BASE_URL}/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!response.ok) {
      console.error('[SakhiAI] API error response:', response.status);
      let errorDetail = `Backend error (${response.status})`;
      try {
        const errorData = await response.json();
        errorDetail = errorData.detail || errorDetail;
      } catch (e) {
        // Response wasn't JSON
      }
      throw new Error(errorDetail);
    }

    const data = await response.json();
    console.log('[SakhiAI] API response received successfully');
    return data as BackendResult;
  } catch (error) {
    const isAbort = error instanceof Error && error.name === 'AbortError';
    const isNetworkError = error instanceof TypeError;

    let userFriendlyMessage = 'Unable to connect to health server. Please check your internet connection.';

    if (isAbort) {
      userFriendlyMessage = 'Request timed out. Please check your backend server is running.';
      console.error('[SakhiAI] Request timeout - backend may be offline');
    } else if (isNetworkError) {
      userFriendlyMessage = 'Backend server not reachable. Please check it is running at: ' + API_BASE_URL;
      console.error('[SakhiAI] Network error - backend not reachable at:', API_BASE_URL);
    } else if (error instanceof Error) {
      userFriendlyMessage = error.message;
      console.error('[SakhiAI] API Error:', error.message);
    }

    console.error('[SakhiAI] Full error:', error);
    throw new Error(userFriendlyMessage);
  }
}

export function getApiUrl(): string {
  return API_BASE_URL;
}

export function isMockModeEnabled(): boolean {
  return USE_MOCK_MODE;
}
