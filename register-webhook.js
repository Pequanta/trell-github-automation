require('dotenv').config();
const axios = require('axios');

const TRELLO_API_KEY = process.env.TRELLO_API_KEY;
const TRELLO_API_TOKEN = process.env.TRELLO_API_TOKEN;
const TRELLO_BOARD_ID = process.env.TRELLO_BOARD_ID;

const callbackURL = process.argv[2];

if (!callbackURL) {
    console.error('Please provide your public webhook URL as an argument.');
    console.error('Example: node register-webhook.js https://your-server.com/webhook');
    process.exit(1);
}

if (!TRELLO_API_KEY || !TRELLO_API_TOKEN || !TRELLO_BOARD_ID) {
    console.error('Missing Trello credentials in .env file.');
    process.exit(1);
}

async function registerWebhook() {
    try {
        const response = await axios.post(`https://api.trello.com/1/webhooks/`, null, {
            params: {
                key: TRELLO_API_KEY,
                token: TRELLO_API_TOKEN,
                callbackURL: callbackURL,
                idModel: TRELLO_BOARD_ID,
                description: 'GitHub Automation Webhook'
            }
        });
        console.log('Webhook registered successfully!');
        console.log(response.data);
    } catch (error) {
        console.error('Failed to register webhook:', error.response ? error.response.data : error.message);
    }
}

registerWebhook();
