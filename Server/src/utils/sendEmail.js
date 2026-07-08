const nodemailer = require("nodemailer");

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

//to send email
const sendEmail = async ({ to, subject, html }) => {
  await transporter.sendMail({
    from: `"Pizza Delivery" <${process.env.SMTP_USER}>`,
    to,
    subject,
    html,
  });
};

module.exports=sendEmail
