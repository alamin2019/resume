# Portfolio Setup Guide

## Profile Picture Setup
This document provides instructions for setting up the profile picture component in your portfolio application.

## Current Setup
The profile component now features:
- Clean, circular profile picture display
- Subtle background decoration
- Fallback placeholder when image is missing
- Responsive design

## Image Requirements
To display your profile picture:
1. **Save your photo** to the `public/images/` folder
2. **Name it exactly**: `alamin-profile.jpg`
3. **Format**: JPG, PNG, or WebP
4. **Size**: Recommended 400x400 pixels or larger
5. **File size**: Under 2MB for optimal performance

## Gmail SMTP Setup for Contact Form
Your contact form is configured to send emails to `alamin20192019@gmail.com` using Gmail SMTP directly. Follow these steps:

### Step 1: Enable 2-Factor Authentication
1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Click "Security" → "2-Step Verification"
3. Enable 2-factor authentication if not already enabled

### Step 2: Generate Gmail App Password
1. In Google Account Settings, go to "Security"
2. Click "App passwords" (under 2-Step Verification)
3. Select "Mail" and "Other (Custom name)"
4. Enter "Portfolio Contact Form" as the name
5. Click "Generate"
6. **Copy the 16-character app password** (you'll need this)

### Step 3: Create Environment File
1. Create a file named `.env.local` in your project root
2. Add these environment variables:
   ```
   GMAIL_USER=alamin20192019@gmail.com
   GMAIL_APP_PASSWORD=your_16_character_app_password
   ```
3. Replace `your_16_character_app_password` with the actual app password

### Step 4: Test the Contact Form
1. Start your development server: `npm run dev`
2. Go to the contact section of your portfolio
3. Fill out and submit the contact form
4. Check your email at `alamin20192019@gmail.com`

## File Structure
```
public/images/
├── alamin-profile.jpg  ← Your profile photo here
└── README.md

components/
└── Contact.tsx  ← Contact form with Gmail SMTP

app/api/send-email/
└── route.ts  ← API endpoint for sending emails

.env.local  ← Environment variables (create this file)
```

## Fallback Display
If no image is found, the component will show:
- Professional emoji icon
- Your name and title
- Gradient background

## Styling Features
- Circular frame with white border
- Subtle shadow effects
- Responsive sizing (mobile and desktop)
- Background gradient decoration

## Best Practices
- Use a professional headshot
- Ensure good lighting and quality
- Square or close-to-square aspect ratio works best
- The component automatically handles responsive sizing
- Keep your Gmail app password secure
- Never commit .env.local to version control
- Test your contact form after setup
