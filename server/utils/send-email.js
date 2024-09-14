const nodemailer = require("nodemailer");

module.exports = async (emailObj) => {
    try {
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT,
            secure: false,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
            tls: {
                // do not fail on invalid certs
                rejectUnauthorized: false,
            },
        });

        const mailOptions = {
            from: process.env.EMAIL_FROM,
            to: process.env.EMAIL_TO,
            host: process.env.SMTP_HOST,
            subject: `QuickOps Query: from ${emailObj.firstName} ${emailObj.lastName}`,
            html: `
                <div>
                    Name:
                    <strong>${emailObj.firstName} ${emailObj.lastName}</strong>
                </div>
                <div>
                    email:
                    <strong> ${emailObj.email}</strong>
                </div>
                <div>
                    Phone Number:
                    <strong> ${emailObj.phoneNumber}</strong>
                </div>
                <div>
                    Message:
                    <p>${emailObj.message}</p>
                </div>
            `,
        };
        return await transporter.sendMail(mailOptions);
    } catch (err) {
        return { error: err };
    }
};
