const fs = require('fs');
const path = require('path');

// Your Gmail credentials
const GMAIL_USER = 'alamin20192019@gmail.com';
const GMAIL_APP_PASSWORD = 'aicw yslr rjns tygy';

// Create .env.local file
const envContent = `# Gmail SMTP Configuration
GMAIL_USER=${GMAIL_USER}
GMAIL_APP_PASSWORD=${GMAIL_APP_PASSWORD}
`;

const envPath = path.join(__dirname, '.env.local');

try {
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env.local file created successfully!');
  console.log(`📧 Gmail User: ${GMAIL_USER}`);
  console.log(`🔑 App Password: ${GMAIL_APP_PASSWORD}`);
  console.log('\n🚀 Your SMTP is now configured!');
  console.log('📝 Next steps:');
  console.log('1. Start your dev server: npm run dev');
  console.log('2. Test the contact form');
  console.log('3. Check your email at alamin20192019@gmail.com');
} catch (error) {
  console.error('❌ Error creating .env.local file:', error.message);
  console.log('\n📝 Please create .env.local manually with this content:');
  console.log(envContent);
}
