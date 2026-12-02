# Pavan Ketineni Portfolio

## Contact form email delivery

The contact form sends submissions through the Vercel serverless function in `api/contact.js` and the Resend email API.

1. Create a Resend account and an API key.
2. Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` in the Vercel project's Environment Variables. Use a sender address Resend allows for your account; verify a domain in Resend before sending from your own domain. `onboarding@resend.dev` is suitable for testing only under Resend's sender restrictions.
3. The recipient is `ketinenipavan@gmail.com`. Redeploy the project after adding or changing the environment variables.

Use `.env.example` as a local configuration template. Never commit a real API key. The contact endpoint validates and sanitizes submissions, rejects honeypot submissions, and applies a best-effort per-instance IP limit of five requests per 15 minutes.
