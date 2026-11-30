# AI Smart Expense Assistant

## Overview

The AI Smart Expense Assistant is a backend application
that helps users understand their monthly spending,
analyse expense categories and track their budget.

It uses LangChain, Google Gemini and custom tools
to retrieve and calculate expense information
before generating natural-language responses.

## Features

- Calculates total monthly expenses.
- Retrieves expenses for individual categories.
- Provides a category-wise spending breakdown.
- Calculates remaining budget.
- Identifies the highest spending category.
- Answers questions about proposed purchases.
- Provides spending suggestions grounded in data.
- Handles unknown expense categories.
- Uses Zod for tool input validation.
- Logs tool executions.
- Exposes a REST API using Express.js.

## Technologies Used

- Node.js
- Express.js
- LangChain
- Google Gemini
- Zod
- Postman

## Expense Dataset

The application uses simulated monthly expense data.

| Category | Amount (INR) |
|---|---:|
| Food | 2,200 |
| Travel | 1,800 |
| Shopping | 5,500 |
| Entertainment | 2,200 |
| Utilities | 1,800 |
| Total | 13,500 |

Monthly budget: INR 20,000

Remaining budget: INR 6,500

## Installation

Clone the repository:

```bash
git clone <repository-url>