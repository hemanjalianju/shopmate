const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host:"smtp.gmail.com",
    port:587,
    secure:false,
    auth:{
        user:process.env.SMTP_EMAIL,
        pass:process.env.SMTP_PASSWORD
    }
});

const sendVerificationEmail = async (email, name, token) => {
    const verifyLink = `http://localhost:3001/verify-email?token=${token}`;
    
    await transporter.sendMail({
        from: '"shopMate" <${process.env.SMTP_EMAIL}>',
        to: email,
        subject: "Verify Your email",
        html: `
            <h2>Hello ${name},</h2>
            <p>please verify your email to activate your account.</p>
            <a href="${verifyLink}">Verify Email</a>
        `
    });
};

const sendEmail = async ({to, subject, text, html}) => {
    await transporter.sendMail({
        from: '"shopMate" <${process.env.SMTP_EMAIL}>',
        to,
        subject,
        text,
        html
    });
};

module.exports = { sendVerificationEmail, sendEmail };