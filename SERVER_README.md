# Portfolio Server Setup

A Node.js/Express server for your personal portfolio website with contact form functionality and email integration.

## Features

- ✅ **Static File Serving** - Serves all HTML, CSS, JavaScript, and assets
- ✅ **Contact Form API** - RESTful endpoint for form submissions
- ✅ **Email Integration** - Supports Gmail, SendGrid, Mailgun, and custom SMTP
- ✅ **CORS Support** - Cross-origin request handling
- ✅ **Environment Configuration** - Secure credential management
- ✅ **Error Handling** - Comprehensive error logging and user feedback
- ✅ **Health Check** - API endpoint for monitoring server status

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to create your `.env` file (the `.env` file is gitignored for security):

```bash
cp .env.example .env
```

Then edit `.env` with your configuration:

```env
PORT=3000
EMAIL_ENABLED=false  # Set to 'true' to enable email sending
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
RECIPIENT_EMAIL=your-email@gmail.com
```

### 3. Start the Server

```bash
npm start
```

Your portfolio will be available at `http://localhost:3000`

## Email Configuration

### Testing Mode (Default)

By default, `EMAIL_ENABLED=false` in your `.env` file. In this mode:
- Contact form submissions are logged to the console
- No actual emails are sent
- Perfect for development and testing

### Production Mode with Gmail

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate an App Password**:
   - Go to [Google Account Security](https://myaccount.google.com/security)
   - Navigate to "2-Step Verification" → "App passwords"
   - Generate a new app password for "Mail"
3. **Update `.env`**:
   ```env
   EMAIL_ENABLED=true
   EMAIL_SERVICE=gmail
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-generated-app-password
   RECIPIENT_EMAIL=your-email@gmail.com
   ```

### Production Mode with SendGrid

1. **Sign up** for a free [SendGrid account](https://sendgrid.com/)
2. **Create an API Key** from the SendGrid dashboard
3. **Update `.env`**:
   ```env
   EMAIL_ENABLED=true
   EMAIL_SERVICE=sendgrid
   SENDGRID_API_KEY=your-sendgrid-api-key
   RECIPIENT_EMAIL=your-email@example.com
   ```

### Custom SMTP Configuration

For other email services (Mailgun, AWS SES, etc.):

```env
EMAIL_ENABLED=true
SMTP_HOST=smtp.mailgun.org
SMTP_PORT=587
SMTP_SECURE=false
EMAIL_USER=your-smtp-username
EMAIL_PASSWORD=your-smtp-password
RECIPIENT_EMAIL=your-email@example.com
```

## API Endpoints

### POST `/api/contact`

Submit a contact form message.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'd like to discuss a project..."
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Thank you for your message! I'll get back to you soon."
}
```

**Error Response (400/500):**
```json
{
  "success": false,
  "message": "Error description"
}
```

### GET `/api/health`

Check server status.

**Response (200):**
```json
{
  "status": "OK",
  "timestamp": "2026-01-02T07:56:33.123Z",
  "emailEnabled": false
}
```

## Development

### Run with Auto-Reload (Nodemon)

For development with automatic restarts on file changes:

```bash
npm run dev
```

### File Structure

```
personal-portfolio/
├── server.js           # Express server
├── package.json        # Dependencies and scripts
├── .env               # Environment variables (gitignored)
├── .env.example       # Environment template
├── .gitignore         # Git ignore rules
├── index.html         # Main page
├── about.html         # About page
├── skills.html        # Skills page
├── projects.html      # Projects page
├── contact.html       # Contact page
├── css/
│   └── style.css      # Styles + notification animations
├── js/
│   └── main.js        # Client-side JavaScript + form handling
└── assets/
    └── images/        # Images and assets
```

## Deployment

### Deploy to Heroku

1. Install Heroku CLI
2. Create a new Heroku app:
   ```bash
   heroku create your-portfolio-name
   ```
3. Set environment variables:
   ```bash
   heroku config:set EMAIL_ENABLED=true
   heroku config:set EMAIL_SERVICE=gmail
   heroku config:set EMAIL_USER=your-email@gmail.com
   heroku config:set EMAIL_PASSWORD=your-app-password
   heroku config:set RECIPIENT_EMAIL=your-email@gmail.com
   ```
4. Deploy:
   ```bash
   git push heroku main
   ```

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Set environment variables in Vercel dashboard
4. Your portfolio is live!

### Deploy to Railway

1. Connect your GitHub repository to Railway
2. Add environment variables in Railway dashboard
3. Railway will auto-deploy on commits

## Troubleshooting

### Contact form not submitting

- Check browser console for errors
- Verify server is running
- Ensure you're accessing via `http://localhost:3000` (not file://)

### Emails not sending

- Verify `EMAIL_ENABLED=true` in `.env`
- Check email credentials are correct
- For Gmail, ensure you're using an app-specific password, not your regular password
- Check server console for detailed error messages

### Port already in use

Change the port in `.env`:
```env
PORT=8080
```

## Security Notes

- ✅ `.env` file is gitignored - never commit credentials
- ✅ Use app-specific passwords, not your main email password
- ✅ Environment variables should be set in your hosting platform
- ✅ CORS is enabled - configure as needed for production

## Support

For issues or questions, check the server console logs which provide detailed information about all requests and errors.

---

**Enjoy your portfolio! 🚀**
