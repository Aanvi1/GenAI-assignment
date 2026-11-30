# AI Shopping Advisor and Market Comparison Agent

## Overview

The AI Shopping Advisor is a backend application that
helps users find products, compare prices, check
availability and make shopping decisions.

It uses LangChain, Google Gemini, Tavily Search and
custom product catalogue tools to provide
data-grounded shopping recommendations.

## Features

- Searches products in the internal catalogue.
- Filters products by category, budget and RAM.
- Checks stock availability.
- Performs external market research using Tavily.
- Compares store prices with external offers.
- Recommends products based on user requirements.
- Distinguishes internal store information
  from external research.
- Uses Zod for tool input validation.
- Logs custom tool executions.
- Exposes a REST API using Express.js.

## Technologies Used

- Node.js
- Express.js
- LangChain
- Google Gemini
- Tavily Search
- Zod
- Postman

## Product Catalogue

The application uses fictional product data.

| Product | Category | Price (INR) | Stock | RAM |
|---|---|---:|---:|---|
| Lenovo IdeaPad | Laptop | 45,000 | 8 | 8GB |
| ASUS Vivobook | Laptop | 55,000 | 5 | 16GB |
| MacBook Air | Laptop | 90,000 | 3 | 16GB |
| Dell Inspiron | Laptop | 60,000 | 0 | 16GB |
| Logitech Mouse | Accessories | 1,500 | 20 | N/A |
| Mechanical Keyboard | Accessories | 3,500 | 12 | N/A |

## Installation

Clone the repository:

```bash
git clone <repository-url>