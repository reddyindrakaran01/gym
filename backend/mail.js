import nodemailer from 'nodemailer';

const isEmailConfigured = () => {
  return (
    process.env.SMTP_HOST &&
    process.env.SMTP_PORT &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS &&
    process.env.NOTIFICATION_EMAIL
  );
};

export async function sendNotification(contact) {
  if (!isEmailConfigured()) {
    console.log('Email notification skipped: SMTP settings are not configured.');
    return false;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const mailOptions = {
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: process.env.NOTIFICATION_EMAIL,
    subject: `New message from ${contact.name}`,
    text: `You have a new contact submission:\n\nName: ${contact.name}\nEmail: ${contact.email}\nMessage:\n${contact.message}\n\nReceived at: ${contact.receivedAt}`,
    html: `<p>You have a new contact submission:</p>
           <ul>
             <li><strong>Name:</strong> ${contact.name}</li>
             <li><strong>Email:</strong> ${contact.email}</li>
             <li><strong>Message:</strong> ${contact.message}</li>
             <li><strong>Received at:</strong> ${contact.receivedAt}</li>
           </ul>`,
  };

  const result = await transporter.sendMail(mailOptions);
  console.log('Notification email sent:', result.messageId);
  return true;
}
