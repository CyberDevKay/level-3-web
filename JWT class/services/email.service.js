const nodemailer = require("nodemailer")

const transporter = nodemailer.createTransport({
host: "smtp.gmail.com",
port: 587,
secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
},
});

// try {
// await transporter.verify();
// console.log("Server is ready to take our messages");
// } catch (err) {
// console.error("Verification failed:", err);
// }

const template = ({ name, verificationlink }) =>{

    return`<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<title>Verify Your Email</title>
<!--[if mso]>
<noscript>
<xml>
    <o:OfficeDocumentSettings>
    <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
</xml>
</noscript>
<![endif]-->
<style>
/* Client resets */
body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
body { margin: 0; padding: 0; width: 100% !important; height: 100% !important; }

/* Responsive */
@media screen and (max-width: 600px) {
    .email-container { width: 100% !important; }
    .fluid-padding { padding-left: 24px !important; padding-right: 24px !important; }
    .stack-column { display: block !important; width: 100% !important; }
    .mobile-hide { display: none !important; }
    .button-td, .button-a { width: 100% !important; }
}

/* Dark mode hint (supported clients) */
@media (prefers-color-scheme: dark) {
    .bg-body { background-color: #111111 !important; }
    .bg-card { background-color: #1c1c1e !important; }
    .text-primary { color: #f5f5f7 !important; }
    .text-secondary { color: #a1a1a6 !important; }
    .border-card { border-color: #2c2c2e !important; }
}
</style>
</head>
<body class="bg-body" style="margin:0; padding:0; background-color:#f4f4f7; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">

<!-- Preview text (hidden, shows in inbox preview) -->
<div style="display:none; max-height:0; overflow:hidden; mso-hide:all;">
Confirm your email address to finish setting up your account.
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="bg-body" style="background-color:#f4f4f7;">
<tr>
    <td align="center" style="padding: 40px 16px;">

    <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="email-container" style="width:600px; max-width:600px;">

        <!-- Logo -->
        <tr>
        <td align="center" style="padding-bottom: 24px;">
            <!-- Replace src with your hosted logo URL -->
            <img src="https://example.com/logo.png" width="140" alt="Your Company" style="display:block; width:140px; max-width:140px;">
        </td>
        </tr>

        <!-- Card -->
        <tr>
        <td class="bg-card border-card" style="background-color:#ffffff; border:1px solid #e6e6eb; border-radius:12px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">

            <!-- Heading -->
            <tr>
                <td class="fluid-padding" style="padding: 40px 40px 0 40px;" align="center">
                <h1 class="text-primary" style="margin:0; font-size:22px; line-height:30px; font-weight:700; color:#1a1a1e;">
                    Confirm your email address
                </h1>
                </td>
            </tr>

            <!-- Body copy -->
            <tr>
                <td class="fluid-padding" style="padding: 16px 40px 0 40px;" align="center">
                <p class="text-secondary" style="margin:0; font-size:15px; line-height:24px; color:#5b5b66;">
                    Hi ${name}, thanks for signing up. Please confirm this is your email
                    address by clicking the button below. This link expires in {{expiry_hours}} hours.
                </p>
                </td>
            </tr>

            <!-- Button -->
            <tr>
                <td align="center" style="padding: 32px 40px 8px 40px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                    <tr>
                    <td class="button-td" align="center" style="border-radius: 8px; background-color:#4f46e5;">
                        <a href="${verificationlink}" target="_blank" class="button-a"
                            style="display:inline-block; padding: 14px 32px; font-size:15px; font-weight:600; color:#ffffff; text-decoration:none; border-radius:8px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
                        Verify Email Address
                        </a>
                    </td>
                    </tr>
                </table>
                </td>
            </tr>

            <!-- Fallback link -->
            <tr>
                <td class="fluid-padding" style="padding: 8px 40px 0 40px;" align="center">
                <p style="margin:0; font-size:13px; line-height:20px; color:#9a9aa5;">
                    Or copy and paste this link into your browser:<br>
                    <a href="{{verification_link}}" style="color:#4f46e5; word-break:break-all;">${verificationlink}</a>
                </p>
                </td>
            </tr>

            <!-- Divider -->
            <tr>
                <td class="fluid-padding" style="padding: 32px 40px 0 40px;">
                <hr style="border:none; border-top:1px solid #ebebf0; margin:0;">
                </td>
            </tr>

            <!-- OTP fallback (optional, delete block if not needed) -->
            <tr>
                <td class="fluid-padding" style="padding: 24px 40px 0 40px;" align="center">
                <p style="margin:0 0 8px 0; font-size:13px; color:#9a9aa5;">
                    Or enter this verification code manually:
                </p>
                <p style="margin:0; font-size:24px; font-weight:700; letter-spacing:4px; color:#1a1a1e;">
                    {{verification_code}}
                </p>
                </td>
            </tr>

            <!-- Security note -->
            <tr>
                <td class="fluid-padding" style="padding: 24px 40px 40px 40px;" align="center">
                <p style="margin:0; font-size:12px; line-height:18px; color:#b0b0ba;">
                    If you didn't create an account with us, you can safely ignore this email.
                </p>
                </td>
            </tr>

            </table>
        </td>
        </tr>

        <!-- Footer -->
        <tr>
        <td align="center" style="padding: 24px 16px;">
            <p style="margin:0; font-size:12px; line-height:18px; color:#a8a8b3;">
            {{company_name}} · {{company_address}}<br>
            <a href="{{unsubscribe_link}}" style="color:#a8a8b3; text-decoration:underline;">Unsubscribe</a>
            </p>
        </td>
        </tr>

    </table>
    </td>
</tr>
</table>

</body>
</html>`
}


const sendVerificationMail = async({ email, name }) =>{
try {
const info = await transporter.sendMail({
from: '"sqi-may-node-class" <sqi-node-class@sqi.com>', // sender address
to: `${email}`, // list of recipients
subject: "Verification", // subject line
// text: "Hello world?", // plain text body
html: template({ name, verificationlink: "https://sqi.edu.ng/"}), // HTML body
});

console.log("Message sent: %s", info.messageId);
// Preview URL is only available when using an Ethereal test account
console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
} catch (err) {
console.error("Error while sending mail:", err);
}
};

module.exports = sendVerificationMail;
