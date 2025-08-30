const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_EMAIL, // put in .env file
    pass: process.env.SMTP_PASS   // your App Password here
  }
});

// Test SMTP connection before starting
transporter.verify((error, success) => {
  if (error) {
    console.error('SMTP connection failed:', error);
  } else {
    console.log('SMTP server is ready to take messages');
  }
});

app.post('/send-otp', async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).send({ error: 'Email and OTP are required' });
  }

  const mailOptions = {
    from: process.env.SMTP_EMAIL,
    to: email,
    subject: 'Your OTP Code',
    text: `Your OTP code is: ${otp}`
  };

  try {
    let info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.response);
    res.status(200).send({ message: 'OTP sent!' });
  } catch (error) {
    console.error('Email send error:', error);
    res.status(500).send({ error: 'Failed to send OTP', details: error.message });
  }
});

app.listen(3000, () => {
  console.log('Secure OTP server running on http://localhost:3000');
});
