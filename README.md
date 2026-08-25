# PNU E-Resources Pathfinder

An AI-assisted research pathfinder that helps students transform a research topic into a practical literature-search strategy.

## Overview

PNU E-Resources Pathfinder helps students move from a broad research topic toward a more structured search process.

Given a research topic, the system generates:

- Research question
- Possible refined research questions
- Research concepts
- Keywords
- Synonyms
- Boolean search query
- Search tips
- Search refinement strategies
- Research resource links

The current version is an MVP intended for demonstration and validation.

## Problem

Students may know what they want to research but struggle with:

- Identifying useful search terms
- Breaking a topic into searchable concepts
- Constructing Boolean queries
- Refining searches when there are too many or too few results
- Knowing where to continue searching for academic literature

## Solution

The Pathfinder provides an AI-assisted workflow that turns a research topic into a structured search strategy.

```text
Research Topic
      ↓
AI Analysis
      ↓
Research Question
      ↓
Research Concepts
      ↓
Keywords & Synonyms
      ↓
Boolean Search Query
      ↓
Search Tips
      ↓
Search Refinement
      ↓
Research Resources
Features
AI Research Topic Analysis

Analyzes a user's research topic and generates a structured research-search strategy.

Research Question Generation

Provides a primary research question and possible refined questions.

Concept Extraction

Breaks the topic into major concepts and provides related keywords and synonyms.

Boolean Query Generation

Generates a Boolean search query using operators such as AND and OR.

Search Tips

Provides practical suggestions for improving literature searches.

Search Refinement

Provides strategies for narrowing searches with too many results or broadening searches with too few results.

Research Resources

Provides links to publicly listed research and library resources.

Resource access may depend on the user's institution, account, campus, or subscription.

Tech Stack
Frontend
React
TypeScript
Vite
Axios
Backend
Node.js
Express
TypeScript
Google Gemini API
Project Structure
pnu-research-pathfinder/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   └── App.tsx
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── routes/
│   │   ├── services/
│   │   └── server.ts
│   └── package.json
│
└── README.md
Requirements
Node.js
npm
Google Gemini API key
Setup

Clone the repository:

git clone <repository-url>
cd pnu-research-pathfinder
Server
cd server
npm install

Create a .env file:

GEMINI_API_KEY=your_api_key_here
PORT=3000

Start the server:

npm run dev

The API will run on:

http://localhost:3000
Client

Open another terminal:

cd client
npm install
npm run dev

The frontend will be available through the Vite development server.

API
Health Check
GET /api/health

Example response:

{
  "status": "ok",
  "service": "pnu-research-pathfinder-api"
}
Analyze Research Topic
POST /api/analyze

Request:

{
  "topic": "effects of social media on academic performance among college students"
}

Example response:

{
  "researchQuestion": "...",
  "improvedResearchQuestions": [],
  "concepts": [],
  "booleanQuery": "...",
  "searchTips": [],
  "refinement": {
    "tooManyResults": [],
    "tooFewResults": []
  }
}
Environment Variables

The server requires:

Variable	Description
GEMINI_API_KEY	Google Gemini API key
PORT	Server port