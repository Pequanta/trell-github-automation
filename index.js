require('dotenv').config();
const express = require('express');
const { handleTrelloWebhook } = require('./src/handlers');

const app = express();
app.use(express.json());

// Trello webhooks require a HEAD or GET response with 200 OK to verify the endpoint
app.head('/webhook', (req, res) => res.status(200).send());
app.get('/webhook', (req, res) => res.status(200).send());

app.post('/webhook', async (req, res) => {
    try {
        await handleTrelloWebhook(req.body);
        res.status(200).send('OK');
    } catch (error) {
        console.error('Error handling webhook:', error);
        res.status(500).send('Internal Server Error');
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
