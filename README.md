# Personal Portfolio Website

A full-stack personal portfolio website built with Node.js, Express, MongoDB, and vanilla frontend assets.

## Features

- Responsive mobile-first UI
- Dynamic portfolio content served from backend APIs
- Contact form with backend validation and MongoDB storage
- Email notifications via server-side service
- Environment-based secure configuration
- Production-ready deployment support

## Getting Started

1. Copy environment variables:

```bash
cp .env.example .env
```

2. Update `.env` with your MongoDB connection and email provider credentials.

3. Install dependencies:

```bash
npm install
```

4. Run in development:

```bash
npm run dev
```

5. Open `http://localhost:5000`.

## Deployment

### Docker

Build and run the container:

```bash
docker build -t portfolio-app .
docker run -p 5000:5000 --env-file .env portfolio-app
```

### Heroku / Railway / Fly.io

This project is ready to deploy to any Node.js hosting provider.

- Ensure `NODE_ENV=production` is set
- Set `MONGO_URI`, `EMAIL_HOST`, `EMAIL_USER`, `EMAIL_PASS`, and `CONTACT_RECIPIENT`
- Use `npm start` as the startup command

## Project Structure

- `server.js` - Express server entry point
- `config/db.js` - MongoDB connection helper
- `routes/api.js` - RESTful API routing
- `controllers/` - request handlers for portfolio and contact endpoints
- `models/Contact.js` - contact form data model
- `services/emailService.js` - Nodemailer email integration
- `public/` - static frontend assets

## Environment Variables

- `PORT`
- `MONGO_URI`
- `EMAIL_HOST`
- `EMAIL_PORT`
- `EMAIL_SECURE`
- `EMAIL_USER`
- `EMAIL_PASS`
- `EMAIL_FROM`
- `CONTACT_RECIPIENT`

## Notes

- Do not commit `.env` to source control.
- Configure email with a trusted SMTP provider.
- For improved security, use provider secrets or platform environment settings.
