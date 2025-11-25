/**
 * Email Service
 * Sends emails using Ethereal and logs a preview URL in the terminal.
 */
const nodemailer = require('nodemailer');
const config = require('../config/config');
const logger = require('../utils/logger');

class EmailService {
  constructor() {
    // Create a single Ethereal test account and transporter when the app starts.
    this.transporterPromise = nodemailer
      .createTestAccount()
      .then((testAccount) => {
        logger.info('Ethereal test account created', {
          user: testAccount.user
        });

        return nodemailer.createTransport({
          host: 'smtp.ethereal.email',
          port: 587,
          secure: false, // TLS
          auth: {
            user: testAccount.user,
            pass: testAccount.pass
          }
        });
      })
      .catch((error) => {
        logger.error('Error creating Ethereal test account', {
          error: error.message
        });
        throw error;
      });
  }

  /**
   * Send credentials to new user (student / professor / HOD).
   * Uses Ethereal and logs a preview URL in the terminal.
   */
  async sendCredentials(email, password) {
    try {
      const transporter = await this.transporterPromise;

      const mailOptions = {
        from: 'University System <no-reply@university.test>',
        to: email,
        subject: 'Your University System Account Credentials',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">Welcome to University Assignment System</h2>
            <p>Your account has been created successfully. Here are your login credentials:</p>
            <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin: 20px 0;">
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Password:</strong> ${password}</p>
            </div>
            <p>Please keep these credentials safe and change your password after your first login.</p>
            <p>You can access the admin system at:
              <a href="http://localhost:${config.port}">http://localhost:${config.port}</a>
            </p>
            <p>Student login page:
              <a href="http://localhost:${config.port}/student-login">
                http://localhost:${config.port}/student-login
              </a>
            </p>
            <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
            <p style="color: #666; font-size: 12px;">This is an automated email. Please do not reply.</p>
          </div>
        `
      };

      const info = await transporter.sendMail(mailOptions);

      const previewUrl = nodemailer.getTestMessageUrl(info);

      logger.info('Credentials email sent via Ethereal', {
        to: email,
        messageId: info.messageId,
        previewUrl
      });

      console.log('\n--- Ethereal Email Preview ---');
      console.log(`To: ${email}`);
      console.log(`Subject: ${mailOptions.subject}`);
      console.log(`Preview URL: ${previewUrl}`);
      console.log('------------------------------\n');

      return { success: true, messageId: info.messageId, previewUrl };
    } catch (error) {
      logger.error('Email sending error (credentials)', {
        email,
        error: error.message
      });
      return { success: false, error: error.message };
    }
  }

  /**
   * Send password reset email via Ethereal (also logs preview URL).
   */
  async sendPasswordReset(email, resetToken) {
    try {
      const transporter = await this.transporterPromise;

      const mailOptions = {
        from: 'University System <no-reply@university.test>',
        to: email,
        subject: 'Password Reset Request',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">Password Reset Request</h2>
            <p>You have requested to reset your password. Click the link below to proceed:</p>
            <div style="margin: 20px 0;">
              <a href="http://localhost:${config.port}/reset-password?token=${resetToken}"
                style="background-color: #007bff; color: white; padding: 10px 20px;
                       text-decoration: none; border-radius: 5px; display: inline-block;">
                Reset Password
              </a>
            </div>
            <p>If you did not request this, please ignore this email.</p>
            <p style="color: #666; font-size: 12px;">This link will expire in 1 hour.</p>
          </div>
        `
      };

      const info = await transporter.sendMail(mailOptions);
      const previewUrl = nodemailer.getTestMessageUrl(info);

      logger.info('Password reset email sent via Ethereal', {
        to: email,
        messageId: info.messageId,
        previewUrl
      });

      console.log('\n--- Ethereal Password Reset Preview ---');
      console.log(`To: ${email}`);
      console.log(`Subject: ${mailOptions.subject}`);
      console.log(`Preview URL: ${previewUrl}`);
      console.log('---------------------------------------\n');

      return { success: true, messageId: info.messageId, previewUrl };
    } catch (error) {
      logger.error('Password reset email error', {
        email,
        error: error.message
      });
      return { success: false, error: error.message };
    }
  }
}

module.exports = new EmailService();