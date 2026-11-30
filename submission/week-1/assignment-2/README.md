# AI Interview Feedback System

## Overview

This project is an AI-powered technical interview evaluator built using Node.js, Express, LangChain and Google's Gemini API. It evaluates a candidate's response to a technical interview question and provides constructive feedback to help improve their understanding.

## Features

- AI-based technical answer evaluation
- Integration with Google's Gemini API through LangChain
- Score out of 10
- Verdict on the candidate's answer
- Identification of strengths
- Identification of missing concepts and misconceptions
- Improved sample answer
- Follow-up interview question
- Input validation
- Error handling

## Tech Stack

- Node.js
- Express
- LangChain
- @langchain/google
- @langchain/core
- Google Gemini
- dotenv
- Postman

## API Endpoint

### GET /

Checks whether the API server is running.

### POST /interview/evaluate

Evaluates a candidate's technical interview answer.

### Request Body

```json
{
  "topic": "JavaScript",
  "difficulty": "beginner",
  "question": "What is a closure in JavaScript?",
  "candidateAnswer": "A closure is a function that remembers variables from its outer lexical scope."
}
```

## Evaluation Criteria

The model evaluates the answer based on:

- Conceptual accuracy
- Completeness
- Relevance
- Clarity

The generated feedback includes a score, verdict, strengths, missing concepts, improved answer and follow-up question.

## Setup Instructions

1. Clone the repository.
2. Run `npm install`.
3. Create a `.env` file.
4. Add the Gemini API key, model name and port.
5. Start the application using `npm start`.

## Environment Variables

- `GEMINI_API_KEY`
- `GEMINI_MODEL`
- `PORT`

Refer to `.env.example` for the configuration format.

## Testing

The endpoint was tested using Postman with correct, partially correct, incorrect, irrelevant and empty answers, as well as a prompt-injection attempt.

## Error Handling

- HTTP 400 for invalid input
- HTTP 502 for AI service failures

## Security

The Gemini API key is stored in environment variables and excluded from version control.