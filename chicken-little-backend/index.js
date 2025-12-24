const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const getAccessToken = async () => {
    const url = "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials";
    const auth = Buffer.from(`${process.env.CONSUMER_KEY}:${process.env.CONSUMER_SECRET}`).toString('base64');

    const response = await axios.get(url, {
        headers: {
            Authorization: `Basic ${auth}`
        }
    });

    return response.data.access_token;
};

const formatPhoneNumber = (phone) => {
    if (phone.startsWith('0')) {
        return '254' + phone.substring(1);
    }
    if (phone.startsWith('+')) {
        return phone.substring(1);
    }
    return phone;
};

// Endpoint to trigger STK Push
app.post('/api/stkpush', async (req, res) => {
    const { phone, amount } = req.body;
    const formattedPhone = formatPhoneNumber(phone);

    const timestamp = new Date()
        .toISOString()
        .replace(/[-:.TZ]/g, '')
        .slice(0, 14);

    const password = Buffer.from(
        process.env.BUSINESS_SHORT_CODE + process.env.PASSKEY + timestamp
    ).toString('base64');

    try {
        const token = await getAccessToken();

        const response = await axios.post(
            "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
            {
                BusinessShortCode: process.env.BUSINESS_SHORT_CODE,
                Password: password,
                Timestamp: timestamp,
                TransactionType: "CustomerPayBillOnline",
                Amount: amount,
                PartyA: formattedPhone,
                PartyB: process.env.BUSINESS_SHORT_CODE,
                PhoneNumber: formattedPhone,
                CallBackURL: process.env.CALLBACK_URL, // this will point to your vercel app
                AccountReference: "KwakwaChicken",
                TransactionDesc: "Payment for food"
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        res.json(response.data);

    } catch (error) {
        console.error('Error initiating STK Push', error.response?.data || error.message);
        res.status(500).json({ error: 'Failed to initiate STK Push' });
    }
});

// Callback endpoint to receive payment confirmation from Safaricom
app.post('/api/callback', (req, res) => {
    console.log("M-PESA Callback received:", JSON.stringify(req.body, null, 2));

    // TODO: validate payment, update order status in database
    // for now just log and respond

    res.status(200).send('Callback received');
});

// ⚡ DO NOT use app.listen()
// Just export the app
module.exports = app;
//UNDO ONCE GET RID OF ALL CODE