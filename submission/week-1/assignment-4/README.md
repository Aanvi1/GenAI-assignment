# AI University Helpdesk Agent

## Overview

The AI University Helpdesk Agent is a backend application that
answers student queries about university policies and information.

It uses LangChain, Google Gemini, and a custom university
information retrieval tool to provide answers based on stored
university information.

## Features

- Answers questions about university policies.
- Retrieves information using a custom LangChain tool.
- Uses Zod to validate tool inputs.
- Supports natural-language questions.
- Handles questions involving multiple topics.
- Identifies questions for which information is unavailable.
- Logs custom tool executions in the terminal.
- Exposes a REST API using Express.js.

## Technologies Used

- Node.js
- Express.js
- LangChain
- Google Gemini
- Zod
- Postman

## University Information

The application uses fictional university information:

| Topic | Information |
|---|---|
| Attendance | Minimum attendance requirement is 75%. |
| Examinations | End-term examinations begin on December 15. |
| Fees | Semester fee payment deadline is December 5. |
| Library | Library is open from 8 AM to 10 PM. |
| Assignments | Late submissions carry a penalty of 10% per day. |
| Scholarship | Students with a CGPA above 9 are eligible to apply for a merit scholarship. |

## Installation

Clone the repository:

```bash
git clone <repository-url>