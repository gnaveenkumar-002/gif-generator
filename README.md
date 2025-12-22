# GIF Generator API

This project is a simple GIF generator built using **Node.js**, **TypeScript**, **AWS Lambda**, and the **Giphy API**.

The application is written in **TypeScript**, compiled to **JavaScript**, and deployed to **AWS Lambda** using a **Lambda Function URL**. No frontend UI is required.

---

## Features
- Accepts a prompt directly from the URL
- Fetches a GIF from the Giphy API
- Returns the GIF rendered directly in the browser (HTML response)
- Uses AWS Lambda Function URL for public access

---

## Tech Stack
- TypeScript → JavaScript
- Node.js
- AWS Lambda
- Giphy API

---

## API Usage

This project uses an **AWS Lambda Function URL**.  
The user provides the prompt directly in the URL.

### Endpoint

# GIF Generator API

This project is a simple GIF generator built using **Node.js**, **TypeScript**, **AWS Lambda**, and the **Giphy API**.

The application is written in **TypeScript**, compiled to **JavaScript**, and deployed to **AWS Lambda** using a **Lambda Function URL**. No frontend UI is required.

---

## Features
- Accepts a prompt directly from the URL
- Fetches a GIF from the Giphy API
- Returns the GIF rendered directly in the browser (HTML response)
- Uses AWS Lambda Function URL for public access

---

## Tech Stack
- TypeScript → JavaScript
- Node.js
- AWS Lambda
- Giphy API

---

## API Usage

This project uses an **AWS Lambda Function URL**.  
The user provides the prompt directly in the URL.

### Endpoint

GET {function-url}/gif-gen/{prompt}
### Example
https://<lambda-function-url>/gif-gen/cat

### Response
- Returns an **HTML page** displaying the GIF for the given prompt

---

## Environment Variables

Create a `.env` file locally with the following variable:


> The `.env` file is excluded using `.gitignore` and is not committed to the repository.

---

## Development Flow

1. The code is written in **TypeScript**
2. TypeScript is compiled to **JavaScript** using the TypeScript compiler
3. The compiled JavaScript is deployed to **AWS Lambda**
4. AWS Lambda Function URL is used to invoke the function publicly

---

## Repository Notes
- `node_modules/`, `dist/`, and `.env` are excluded using `.gitignore`
- `package-lock.json` is committed to ensure consistent dependency versions
- The project focuses on backend functionality without a frontend UI
