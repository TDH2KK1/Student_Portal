const nodemailer = require('nodemailer');
require('dotenv').config();

const USER_EMAIL = process.env.USER_EMAIL;
const RAW_EMAIL_APP_PASSWORD = process.env.EMAIL_APP_PASSWORD;
const EMAIL_APP_PASSWORD = RAW_EMAIL_APP_PASSWORD ? RAW_EMAIL_APP_PASSWORD.replace(/\s+/g, '') : undefined;

const createTransports = () => {
    if (!USER_EMAIL || !EMAIL_APP_PASSWORD) return [];
    const commonAuth = { user: USER_EMAIL, pass: EMAIL_APP_PASSWORD };
    return [
        // Attempt 1: service=gmail (simplest for App Password)
        { service: 'gmail', auth: commonAuth },
        // Attempt 2: SMTP 465
        { host: 'smtp.gmail.com', port: 465, secure: true, auth: commonAuth },
        // Attempt 3: SMTP 587 STARTTLS
        { host: 'smtp.gmail.com', port: 587, secure: false, auth: commonAuth },
    ];
};

const SendMailForgotPassword = async (email, otp) => {
    try {
        const transports = createTransports();
        if (!transports.length) throw new Error('Email is not configured');
        let info = null;
        let lastErr = null;
        for (let i = 0; i < transports.length; i++) {
            try {
                const transporter = nodemailer.createTransport(transports[i]);
                info = await transporter.sendMail({
                    from: `"Student Portal App" <${USER_EMAIL}>`,
                    to: email,
                    subject: `${otp} là mã xác nhận đặt lại mật khẩu của bạn`,
                    text: `Xin chào,\n\nMã xác nhận đặt lại mật khẩu của bạn là: ${otp}\n\nNếu bạn không yêu cầu điều này, vui lòng bỏ qua email này.\n\nTrân trọng,\nMoho`,
                    html: `
            <html lang="vi">
            <head>
                <meta charset="UTF-8">
                <style>
                    body { font-family: Arial, sans-serif; background-color: #fff; color: #333; padding: 20px; }
                    .otp { font-size: 28px; font-weight: bold; color: #1877f2; text-align: center; margin: 30px 0; letter-spacing: 4px; }
                    .note { font-size: 16px; line-height: 1.5; text-align: center; }
                </style>
            </head>
            <body>
                <p class="note">Bạn hoặc ai đó đã yêu cầu đặt lại mật khẩu cho tài khoản sử dụng địa chỉ email này.</p>
                <p class="note">Vui lòng nhập mã xác nhận bên dưới để tiếp tục:</p>
                <div class="otp">${otp}</div>
                <p class="note">Nếu bạn không yêu cầu điều này, vui lòng bỏ qua email này.</p>
                <p class="note">Trân trọng,<br><strong>Student Portal App</strong></p>
            </body>
            </html>
            `,
                });
                console.log('Forgot password email sent via attempt', i + 1, info.messageId);
                return true;
            } catch (err) {
                lastErr = err;
                console.log('Send mail attempt failed', i + 1, err?.message || err);
            }
        }
        if (!info) throw lastErr || new Error('Unknown email send error');
    } catch (error) {
        console.log('Error sending forgot password email:', error);
        throw error;
    }
};

module.exports = SendMailForgotPassword;
