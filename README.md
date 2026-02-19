# Next.js Take-Home Exercise

This project is a focused implementation of the requested Next.js form exercise.

## What is included

- Route at `/contact-test`
- Form fields:
  - Name (required)
  - Email (required, format validated)
  - Message (optional)
- On submit:
  - Success message: `Thank you, we received your message.` when valid
  - Clear validation errors when invalid
- Basic SEO:
  - Page title
  - Meta description

## Tech stack

- Next.js (Pages Router)
- React
- JavaScript

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start development server:

   ```bash
   npm run dev
   ```

3. Open:

   ```
   http://localhost:3000/contact-test
   ```

## Production build check

```bash
npm run build
npm run start
```

## Submission notes

- GitHub repository link: https://github.com/eavesa2796

## Bonus response

In production, I would post the form to a secure Next.js API route that authenticates with Salesforce/Pardot using OAuth and sends data server-to-server so credentials are never exposed in the browser. I would keep mapping logic and retry/error handling on the backend, and optionally queue submissions for reliability if the CRM API is temporarily unavailable. For security, I would enforce both client-side and server-side validation, sanitize all inputs, add rate limiting and bot protection (e.g., CAPTCHA or honeypot), and implement CSRF protections where applicable. I would also log submission outcomes without storing sensitive data unnecessarily, and keep secrets in environment variables managed by the hosting platform.
