const nodemailer = require('nodemailer');
require('dotenv').config({ path: '.env.local' });

async function testSMTP() {
  console.log('🧪 Testing Gmail SMTP Connection...\n');
  
  // Check environment variables
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  
  if (!user || !pass) {
    console.error('❌ Environment variables not found!');
    console.log('Make sure .env.local file exists with:');
    console.log('GMAIL_USER=alamin20192019@gmail.com');
    console.log('GMAIL_APP_PASSWORD=aicw yslr rjns tygy');
    return;
  }
  
  console.log(`📧 Gmail User: ${user}`);
  console.log(`🔑 App Password: ${pass ? '✅ Found' : '❌ Missing'}\n`);
  
  try {
    // Create transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass }
    });
    
    console.log('🔌 Creating SMTP transporter...');
    
    // Verify connection
    console.log('🔍 Verifying SMTP connection...');
    await transporter.verify();
    console.log('✅ SMTP connection verified successfully!');
    
    // Test email
    console.log('\n📤 Sending test email...');
    const info = await transporter.sendMail({
      from: user,
      to: user,
      subject: 'Portfolio SMTP Test - Success! 🎉',
      html: `
        <h2>🎉 SMTP Test Successful!</h2>
        <p>Your portfolio contact form SMTP is working perfectly!</p>
        <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
        <p><strong>Status:</strong> ✅ Connected and ready</p>
        <hr>
        <p><em>This is a test email from your portfolio SMTP setup.</em></p>
      `
    });
    
    console.log('✅ Test email sent successfully!');
    console.log(`📧 Message ID: ${info.messageId}`);
    console.log('\n🎯 Your contact form is ready to use!');
    console.log('📝 Check your email at alamin20192019@gmail.com for the test message.');
    
  } catch (error) {
    console.error('❌ SMTP Test Failed:', error.message);
    console.log('\n🔧 Troubleshooting tips:');
    console.log('1. Check if 2-factor authentication is enabled');
    console.log('2. Verify the app password is correct');
    console.log('3. Make sure .env.local file exists');
    console.log('4. Check your internet connection');
  }
}

testSMTP();
