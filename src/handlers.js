const { createIssue, createPullRequest } = require('./github');

async function handleTrelloWebhook(payload) {
    if (!payload || !payload.action) return;

    const action = payload.action;
    const type = action.type;
    const card = action.data.card;

    console.log(`Received Trello event: ${type} for card ${card ? card.name : 'unknown'}`);

    if (type === 'createCard') {
        const title = card.name;
        const body = `Automatically created from Trello Card: https://trello.com/c/${card.shortLink}`;
        
        await createIssue(title, body);
    } else if (type === 'updateCard') {
        if (action.data.listAfter && action.data.listBefore) {
            const listAfterName = action.data.listAfter.name;
            
            // Check if card moved to a list named 'Done'
            if (listAfterName.toLowerCase() === 'done') {
                // By convention, assume the branch is named feature/<shortLink>
                // We fallback to just letting it fail if branch doesn't exist
                const branchName = `feature/${card.shortLink}`;
                const title = `Resolve: ${card.name}`;
                const body = `Automated PR for Trello Card: https://trello.com/c/${card.shortLink}`;
                
                await createPullRequest(title, body, branchName, 'main');
            }
        }
    }
}

module.exports = {
    handleTrelloWebhook
};
