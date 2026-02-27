import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail({ to, subject, html, text }: EmailOptions) {
  try {
    const data = await resend.emails.send({
      from: process.env.EMAIL_FROM || 'Your SaaS <onboarding@resend.dev>',
      to,
      subject,
      html,
      text,
    });
    return { success: true, data };
  } catch (error) {
    console.error('Resend email error:', error);
    return { success: false, error };
  }
}

// Welcome email template
export async function sendWelcomeEmail(email: string, name?: string) {
  return sendEmail({
    to: email,
    subject: 'Welcome to Your SaaS!',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #333;">Welcome to Your SaaS! 🚀</h1>
          <p style="color: #666; font-size: 16px; line-height: 1.6;">
            Hi${name ? ` ${name}` : ''},
          </p>
          <p style="color: #666; font-size: 16px; line-height: 1.6;">
            Thanks for joining us! We're excited to have you on board.
          </p>
          <p style="color: #666; font-size: 16px; line-height: 1.6;">
            Get started by exploring your dashboard and setting up your account.
          </p>
          <a href="${process.env.BASE_URL || 'http://localhost:3000'}/dashboard" 
             style="display: inline-block; background-color: #f97316; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px;">
            Go to Dashboard
          </a>
          <p style="color: #999; font-size: 14px; margin-top: 32px;">
            Best regards,<br>The Your SaaS Team
          </p>
        </body>
      </html>
    `,
  });
}

// Password reset email template
export async function sendPasswordResetEmail(email: string, resetToken: string) {
  const resetUrl = `${process.env.BASE_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;
  
  return sendEmail({
    to: email,
    subject: 'Reset Your Password',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #333;">Reset Your Password 🔐</h1>
          <p style="color: #666; font-size: 16px; line-height: 1.6;">
            You requested to reset your password. Click the button below to create a new password:
          </p>
          <a href="${resetUrl}" 
             style="display: inline-block; background-color: #f97316; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px;">
            Reset Password
          </a>
          <p style="color: #999; font-size: 14px; margin-top: 16px;">
            This link will expire in 1 hour.
          </p>
          <p style="color: #999; font-size: 14px; margin-top: 32px;">
            If you didn't request this, please ignore this email.
          </p>
        </body>
      </html>
    `,
  });
}

// Email verification template
export async function sendVerificationEmail(email: string, verificationToken: string) {
  const verifyUrl = `${process.env.BASE_URL || 'http://localhost:3000'}/verify-email?token=${verificationToken}`;
  
  return sendEmail({
    to: email,
    subject: 'Verify Your Email',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #333;">Verify Your Email 📧</h1>
          <p style="color: #666; font-size: 16px; line-height: 1.6;">
            Thanks for signing up! Please verify your email address by clicking the button below:
          </p>
          <a href="${verifyUrl}" 
             style="display: inline-block; background-color: #f97316; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px;">
            Verify Email
          </a>
          <p style="color: #999; font-size: 14px; margin-top: 32px;">
            If you didn't create an account, please ignore this email.
          </p>
        </body>
      </html>
    `,
  });
}

export default resend;
