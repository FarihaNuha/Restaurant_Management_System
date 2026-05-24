import nodemailer from 'nodemailer';
import env from '../config/env.js';

let transporter = null;

const getTransporter = async () => {
  if (transporter) return transporter;

  if (env.nodeEnv === 'production') {
    transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.port === 465,
      auth: {
        user: env.smtp.user,
        pass: env.smtp.pass,
      },
    });
  } else {
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
    console.log('📧 Ethereal email account:', testAccount.user);
  }

  return transporter;
};

export const sendOTPEmail = async (to, otp, purpose = 'email_verification') => {
  const subject = purpose === 'password_reset'
    ? 'Epicure RMS - Password Reset OTP'
    : 'Epicure RMS - Email Verification OTP';

  const prefix = purpose === 'password_reset' ? 'password-reset' : 'verify';

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="background:#0A0A0A;margin:0;padding:40px 20px;font-family:'Inter',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr><td align="center">
      <table style="max-width:480px;width:100%;background:#141414;border-radius:16px;border:1px solid rgba(255,183,125,0.15);padding:40px;">
        <tr><td align="center" style="padding-bottom:24px;">
          <h1 style="font-family:'Sora',sans-serif;color:#ffffff;font-size:28px;margin:0;">Epicure RMS</h1>
          <p style="color:#A0A0A0;font-size:14px;margin:4px 0 0;">Michelin Edition</p>
        </td></tr>
        <tr><td style="padding-bottom:32px;">
          <p style="color:#E0E0E0;font-size:15px;line-height:1.6;margin:0;text-align:center;">
            ${purpose === 'password_reset'
              ? 'Use the code below to reset your password. This code expires in 10 minutes.'
              : 'Thank you for registering. Use the code below to verify your email address.'}
          </p>
        </td></tr>
        <tr><td align="center" style="padding-bottom:32px;">
          <div style="background:rgba(255,183,125,0.1);border:1px solid rgba(255,183,125,0.2);border-radius:12px;padding:16px 32px;display:inline-block;letter-spacing:8px;">
            <span style="font-family:'JetBrains Mono',monospace;font-size:36px;font-weight:700;color:#ffb77d;">${otp}</span>
          </div>
        </td></tr>
        <tr><td style="padding-bottom:24px;">
          <p style="color:#666;font-size:13px;line-height:1.5;margin:0;text-align:center;">
            If you didn't request this, please ignore this email.<br>
            Never share this code with anyone.
          </p>
        </td></tr>
        <tr><td align="center">
          <a href="${env.clientUrl}/auth/${prefix}?email=${encodeURIComponent(to)}" style="color:#ffb77d;font-size:13px;text-decoration:underline;">
            ${env.clientUrl}/auth/${prefix}
          </a>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  try {
    const transport = await getTransporter();
    const info = await transport.sendMail({
      from: `"Epicure RMS" <${env.smtp.from}>`,
      to,
      subject,
      html,
    });

    if (env.nodeEnv !== 'production') {
      console.log('📧 Preview URL:', nodemailer.getTestMessageUrl(info));
    }

    return info;
  } catch (error) {
    console.error('Email send failed:', error.message);
    return null;
  }
};

export const sendWelcomeEmail = async (to, name) => {
  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="background:#0A0A0A;margin:0;padding:40px 20px;font-family:'Inter',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr><td align="center">
      <table style="max-width:480px;width:100%;background:#141414;border-radius:16px;border:1px solid rgba(255,183,125,0.15);padding:40px;">
        <tr><td align="center" style="padding-bottom:20px;">
          <h1 style="font-family:'Sora',sans-serif;color:#ffffff;font-size:28px;margin:0;">Welcome to Epicure</h1>
        </td></tr>
        <tr><td style="padding-bottom:24px;">
          <p style="color:#E0E0E0;font-size:15px;line-height:1.6;margin:0;text-align:center;">
            Hi ${name},<br><br>
            Your account has been created successfully. You now have access to the Epicure Restaurant Management System.
          </p>
        </td></tr>
        <tr><td align="center" style="padding-bottom:16px;">
          <a href="${env.clientUrl}/auth/login" style="display:inline-block;background:#ffb77d;color:#0A0A0A;text-decoration:none;font-weight:600;padding:12px 32px;border-radius:8px;font-size:15px;">Sign In to Dashboard</a>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  try {
    const transport = await getTransporter();
    const info = await transport.sendMail({
      from: `"Epicure RMS" <${env.smtp.from}>`,
      to,
      subject: 'Welcome to Epicure RMS',
      html,
    });
    return info;
  } catch (error) {
    console.error('Welcome email failed:', error.message);
    return null;
  }
};
