# AI Customer Support Assistant

## Overview

This project is an AI-powered customer support assistant built using Node.js, Express and Google's Gemini API. It generates customer support responses based on predefined company policies and the tone requested by the user.

## Features

- AI-generated customer support replies
- Integration with Google's Gemini API
- Three supported response tones: professional, friendly and apologetic
- Responses grounded in predefined company policies
- Input validation for customer name, complaint and tone
- Error handling for API failures
- REST API built using Express

## Company Policies

1. Returns are accepted within seven days of delivery.
2. Refunds take five to seven business days after approval.
3. Damaged products are eligible for replacement after verification.
4. Orders may be cancelled only before shipment.

## Tech Stack

- Node.js
- Express
- Google Gemini API
- @google/genai
- dotenv
- Postman

## Setup Instructions

1. Clone the repository.
2. Install dependencies using `npm install`.
3. Create a `.env` file in the project root.
4. Add your Gemini API key, model name and port to the `.env` file.
5. Start the server using `npm start`.

## Environment Variables

The project requires the following environment variables:

- `GEMINI_API_KEY`
- `GEMINI_MODEL`
- `PORT`

Refer to `.env.example` for the configuration format.

## API Endpoint

### GET /

Checks whether the API server is running.

### POST /support/reply

Generates a customer support reply.

#### Request Body

```json
{
  "customerName": "Rahul",
  "complaint": "I received a damaged product yesterday.",
  "tone": "professional"
}
```

#### Supported Tones

- professional
- friendly
- apologetic

#### Response

Returns a JSON object containing the AI-generated customer support reply.

## Validation

The API validates that the customer name, complaint and tone are non-empty strings. It also checks that the tone is one of the supported values.

## Error Handling

- HTTP 400 for invalid request inputs
- HTTP 502 for AI service failures

## Testing

The API was tested using Postman with different customer complaints, policy scenarios, valid tones, invalid inputs and error-handling scenarios.

## Security

API credentials are stored in environment variables and excluded from version control using `.gitignore`.

