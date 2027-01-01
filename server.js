const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static(__dirname));

// Configure Gmail only when credentials are supplied outside source control.
const mailUser = process.env.HOTEL_EMAIL_USER;
const mailPass = process.env.HOTEL_EMAIL_PASS;
const transporter = mailUser && mailPass
    ? nodemailer.createTransport({ service: 'Gmail', auth: { user: mailUser, pass: mailPass } })
    : null;

app.post('/send-email', (req, res) => {
    const { firstName, lastName, email, phone, checkIn, checkOut, roomType, guests } = req.body;
    if (![firstName, lastName, email, phone, checkIn, checkOut, roomType].every(Boolean)) {
        return res.status(400).json({ success: false, message: 'Please complete every booking field.' });
    }

    if (!transporter) {
        return res.status(503).json({
            success: false,
            message: 'Email confirmations are not configured yet. Your booking details can still be reviewed on this device.'
        });
    }

    const mailOptions = {
        from: mailUser,
        to: email,
        subject: 'Hotel Registration Confirmation',
        text: `Hello ${firstName} ${lastName},
        
Thank you for registering. Here are your details:
- Email: ${email}
- Phone: ${phone}
- Check-in: ${checkIn}
- Check-out: ${checkOut}
- Room Type: ${roomType}
- Guests: ${guests || 'Not specified'}

Looking forward to hosting you!

Best Regards,
Hotel Team`,
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error(error);
            res.json({ success: false, message: 'Error sending email' });
        } else {
            console.log('Email sent: ' + info.response);
            res.json({ success: true, message: 'Email sent successfully' });
        }
    });
});

app.listen(port, () => {
    console.log(`Hotel Management System is running at http://localhost:${port}`);
});
