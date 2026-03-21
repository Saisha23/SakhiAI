# SakhiAI

AI-powered health companion for women with multilingual symptom triage, risk scoring, and actionable care guidance.

## Highlights

- Multilingual interface (`English`, `Hindi`, `Tamil`, `Bengali`)
- Guided symptom flow:
  - pregnancy check
  - body-part selection
  - symptom selection
  - intelligent results
- Risk classification (`Normal`, `Needs Attention`, `Urgent Care Needed`)
- Contextual recommendations and doctor-visit guidance
- Downloadable report export
- Severe-case action: **Locate my nearest clinic** button on results

## Tech Stack

- React + TypeScript
- Vite
- CSS

## Project Structure

```text
project/
  src/
    screens/        # App screens and UI flow
    data/           # Symptoms and language translations
    utils/          # Result engine + report generation
    App.tsx         # Screen routing and state flow
```

## Getting Started

### Prerequisites

- Node.js 18+ (recommended latest LTS)
- npm

### Installation

```bash
cd project
npm install
```

### Run in development

```bash
npm run dev
```

Open the local URL shown in terminal (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Key User Flow

1. Choose language
2. Start health check
3. Select pregnancy status
4. Select body area and symptoms
5. View result with:
   - urgency badge
   - risk score
   - recommendations
   - doctor advice
   - preventive screenings
6. Download report or restart

## Important Note

SakhiAI is an informational support tool and **not** a substitute for professional medical diagnosis or emergency care.

## Repository

- GitHub: [Saisha23/SakhiAI](https://github.com/Saisha23/SakhiAI)
