// import the nodemailer third party module
const nodemailer = require('nodemailer');

// Create a transporter. It holds configuration of how email is sent
const transporter = nodemailer.createTransport({
  service: 'gmail', // tells Nodemailer to use Gmail's SMTP server
  auth: {                               //specifies login credentials.
    user: 'your-email@gmail.com',       // Replace with your Gmail address
    pass: 'your-app-password'           // Use an App Password, not your Gmail password
  }
});

// Step 2: Define the content of the email
const mailOptions = {
  from: 'your-email@gmail.com',
  to: 'your-email@gmail.com',           // You can send it to yourself
  subject: 'Hello from Node.js!',
  text: 'This is a test email sent using Nodemailer.'
};

// Step 3: Send the email using the transporter and the mailOptions.
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log('Error occurred:', error);
  }
  console.log('Email sent successfully:', info.response);
});