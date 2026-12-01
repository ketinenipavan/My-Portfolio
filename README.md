# Pavan Ketineni Portfolio

## Contact form email delivery

The contact form sends submissions through the Vercel serverless function in `api/contact.js` and the Resend email API.

1. Create a Resend account and an API key.
2. Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` in the Vercel project's Environment Variables. `RESEND_FROM_EMAIL` must be a sender address Resend allows for your account; verify a domain in Resend to send from your own address.
3. Optionally set `CONTACT_TO_EMAIL` to choose the inbox that receives messages. It defaults to `ketinenipavan@gmail.com`.
4. Redeploy the project after adding or changing the environment variables.

Use `.env.example` as a local configuration template. Never commit a real API key.
