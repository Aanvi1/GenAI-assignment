# AI Career Research Assistant

## Overview

This project is an AI-powered career research assistant built using Node.js, Express, LangChain, Google's Gemini API and Tavily Search. It researches current job-market requirements, compares them with a student's existing skills and generates a personalized four-week learning roadmap.

## Features

- Research current job-market requirements using web search
- Compare existing skills with market requirements
- Identify skill gaps and learning priorities
- Generate a four-week learning roadmap
- Recommend practical portfolio projects
- Include relevant source URLs from search results
- Support different career roles and geographic locations
- Validate API inputs
- Handle AI and search errors

## Tech Stack

- Node.js
- Express
- LangChain
- @langchain/google
- @langchain/tavily
- Google Gemini
- Tavily Search
- dotenv
- Postman

## API Endpoint

### GET /

Checks whether the API server is running.

### POST /career/analyze

Researches career requirements and creates a learning roadmap based on the student's profile.

### Request Body

```json
{
  "targetRole": "Backend Developer",
  "currentSkills": ["JavaScript", "Node.js", "Express", "MongoDB"],
  "experienceLevel": "Fresher",
  "location": "India"
}
```

## Output

The generated response includes:

- Current market requirements
- Existing strengths
- Skill gaps and priorities
- Four-week learning roadmap
- Project recommendations
- Relevant source URLs

## Setup Instructions

1. Clone the repository.
2. Install dependencies using `npm install`.
3. Create a `.env` file in the project root.
4. Configure your Gemini and Tavily API keys.
5. Configure the model name and port.
6. Start the server using `npm start`.

## Environment Variables

- `GEMINI_API_KEY`
- `TAVILY_API_KEY`
- `GEMINI_MODEL`
- `PORT`

Refer to `.env.example` for the configuration format.

## Testing

The API was tested using Postman with frontend, backend, AI Engineer, location-specific, missing-input and search-failure scenarios.

## Error Handling

- HTTP 400 for invalid input
- HTTP 502 for upstream AI service failures

## Security

API credentials are stored in environment variables and excluded from version control using `.gitignore`.

## Limitations

Search results depend on the search service, available results and the query. The retrieved sources are not guaranteed to represent the entire job market. The recommendations should be treated as guidance rather than a guarantee of employment.
