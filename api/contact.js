/* global process */
import dns from 'node:dns/promises';
import nodemailer from 'nodemailer';

const escapeHtml = (value) =>
    String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

const stripLineBreaks = (value) => String(value).replace(/[\r\n]+/g, ' ').trim();

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const parseBody = (body) => {
    if (!body) return {};
    if (typeof body === 'string') {
        try {
            return JSON.parse(body);
        } catch {
            return {};
        }
    }
    return body;
};

const stripSurroundingQuotes = (value) =>
    String(value || '').trim().replace(/^['"]|['"]$/g, '').trim();

const resolveGmailIpv4 = async () => {
    try {
        const addresses = await dns.resolve4('smtp.gmail.com');
        if (addresses.length > 0) {
            return addresses[0];
        }
    } catch {
        // Fallback to hostname if IPv4 DNS query fails
    }
    return 'smtp.gmail.com';
};

const TRANSIENT_SOCKET_CODES = new Set([
    'ESOCKET',
    'ETIMEDOUT',
    'ECONNECTION',
    'ECONNRESET',
    'ECONNREFUSED',
    'ENETUNREACH',
    'EHOSTUNREACH',
    'ETLS',
    'EDNS',
]);

const formatSafeMailError = (error) => {
    const code = error?.code || '';
    const responseCode = error?.responseCode;
    const rawMsg = String(error?.message || '');

    if (code === 'EAUTH' || responseCode === 535 || responseCode === 534) {
        return 'Gmail authentication failed. Check GMAIL_USER and make sure GMAIL_APP_PASSWORD is a 16-character Google App Password (not your regular Gmail password).';
    }

    if (/self[- ]signed certificate|unable to verify the first certificate/i.test(rawMsg)) {
        return 'TLS certificate blocked on network (possible antivirus/proxy HTTPS/SMTP scanning).';
    }

    if (TRANSIENT_SOCKET_CODES.has(code)) {
        const subCode = error?.errno && typeof error.errno === 'string'
            ? error.errno
            : (/ECONNRESET|ETIMEDOUT|ENETUNREACH|EHOSTUNREACH|ECONNREFUSED|socket hang up/i.exec(rawMsg)?.[0] || '');
        const detail = subCode && subCode !== code ? `${code}/${subCode}` : code;
        return `Unable to reach Gmail SMTP (${detail}). Check your internet connection, VPN, or firewall/antivirus.`;
    }

    return 'Failed to send message. Please try again.';
};

const sendWithGmail = async ({ gmailUser, gmailAppPassword, mailOptions }) => {
    const targetHost = await resolveGmailIpv4();
    const attempts = [
        { port: 465, secure: true },
        { port: 587, secure: false },
    ];

    let lastError;
    for (const attempt of attempts) {
        const transporter = nodemailer.createTransport({
            host: targetHost,
            port: attempt.port,
            secure: attempt.secure,
            requireTLS: !attempt.secure,
            auth: {
                user: gmailUser,
                pass: gmailAppPassword,
            },
            connectionTimeout: 10000,
            greetingTimeout: 10000,
            socketTimeout: 15000,
            tls: {
                servername: 'smtp.gmail.com',
                minVersion: 'TLSv1.2',
            },
        });

        try {
            await transporter.sendMail(mailOptions);
            return;
        } catch (error) {
            lastError = error;
            // Only retry alternate port on socket/connection failures, never on auth rejection
            if (!TRANSIENT_SOCKET_CODES.has(error?.code)) {
                throw error;
            }
            console.warn(
                `Gmail SMTP port ${attempt.port} failed (${error?.code || 'unknown'}: ${error?.message || error}), trying fallback...`
            );
        }
    }

    throw lastError;
};

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { name, email, subject, message } = parseBody(req.body);

    const cleanName = stripLineBreaks(name || '');
    const cleanEmail = stripLineBreaks(email || '');
    const cleanSubject = stripLineBreaks(subject || '');
    const cleanMessage = String(message || '').trim();

    if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
        return res.status(400).json({ error: 'All fields (name, email, subject, message) are required.' });
    }

    if (!emailRegex.test(cleanEmail)) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    const gmailUser = stripSurroundingQuotes(process.env.GMAIL_USER);
    const gmailAppPassword = stripSurroundingQuotes(process.env.GMAIL_APP_PASSWORD).replace(/\s+/g, '');
    const recipients = stripSurroundingQuotes(process.env.MAIL_TO)
        .split(/[,;]+/)
        .map((addr) => stripSurroundingQuotes(addr))
        .filter((addr) => emailRegex.test(addr));

    if (!gmailUser || !gmailAppPassword || recipients.length === 0) {
        console.error('Contact API missing or invalid mail environment configuration.');
        return res.status(500).json({ error: 'Email service is not configured yet.' });
    }

    const mailOptions = {
        from: `"FutureSoft India Website" <${gmailUser}>`,
        to: recipients,
        replyTo: cleanEmail,
        subject: `[Website Inquiry] ${cleanSubject}`,
        text: [
            'New inquiry received from FutureSoft India website:',
            '',
            `Name: ${cleanName}`,
            `Email: ${cleanEmail}`,
            `Subject: ${cleanSubject}`,
            '',
            'Message:',
            cleanMessage,
        ].join('\n'),
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a;">
                <h2 style="color: #2563eb; margin-bottom: 16px;">New Website Inquiry</h2>
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
                    <tr>
                        <td style="padding: 8px 0; font-weight: bold; width: 90px;">Name:</td>
                        <td style="padding: 8px 0;">${escapeHtml(cleanName)}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0; font-weight: bold;">Email:</td>
                        <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(cleanEmail)}">${escapeHtml(cleanEmail)}</a></td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0; font-weight: bold;">Subject:</td>
                        <td style="padding: 8px 0;">${escapeHtml(cleanSubject)}</td>
                    </tr>
                </table>
                <div style="padding: 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; white-space: pre-wrap; line-height: 1.6;">
                    ${escapeHtml(cleanMessage)}
                </div>
            </div>
        `,
    };

    try {
        await sendWithGmail({ gmailUser, gmailAppPassword, mailOptions });
        return res.status(200).json({ success: true, message: 'Message sent successfully.' });
    } catch (error) {
        console.error('Failed to send contact email:', error?.code, error?.message || error);
        return res.status(500).json({ error: formatSafeMailError(error) });
    }
}
