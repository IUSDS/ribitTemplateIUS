/**
 * Configuration object for Nodemailer.
 * Reads SMTP settings from environment variables.
 */
export const emailConfig = {
  host: process.env.NODEMAILER_HOST, // Replace with your SMTP host
  port: process.env.NODEMAILER_PORT, // Replace with your SMTP port
  secure: true, // true for 465, false for other ports
  auth: {
    user: process.env.NODEMAILER_USERNAME, // Replace with your SMTP username
    pass: process.env.NODEMAILER_PASSWORD, // Replace with your SMTP password
  },
};
