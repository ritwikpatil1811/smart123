
import nodemailer from 'nodemailer';

export async function sendEmail(to: string, subject: string, text: string) {
  // Configure the transporter
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER, // Replace with your email
      pass: process.env.EMAIL_PASS // Replace with your password
    }
  });

  // Mail options
  const mailOptions = {
    from: process.env.EMAIL_USER, // Replace with your email
    to,
    subject,
    text
  };

  // Send the email
  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ' + info.response);
  } catch (error) {
    console.error('Error sending email: ', error);
  }
}
