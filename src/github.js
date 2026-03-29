const { Octokit } = require('@octokit/rest');

const github = new Octokit({
    auth: process.env.GITHUB_TOKEN
});

const owner = process.env.GITHUB_OWNER;
const repo = process.env.GITHUB_REPO;

async function createIssue(title, body) {
    if (!process.env.GITHUB_TOKEN) {
        console.warn('GITHUB_TOKEN not set. Skipping issue creation.');
        return;
    }
    console.log(`Creating GitHub Issue: ${title}`);
    const response = await github.rest.issues.create({
        owner,
        repo,
        title,
        body
    });
    console.log(`Issue created: ${response.data.html_url}`);
    return response.data;
}

async function createPullRequest(title, body, head, base = 'main') {
    if (!process.env.GITHUB_TOKEN) {
        console.warn('GITHUB_TOKEN not set. Skipping PR creation.');
        return;
    }
    console.log(`Creating GitHub PR: ${title} from ${head} to ${base}`);
    try {
        const response = await github.rest.pulls.create({
            owner,
            repo,
            title,
            body,
            head,
            base
        });
        console.log(`PR created: ${response.data.html_url}`);
        return response.data;
    } catch (error) {
        console.error('Failed to create PR (Ensure the branch exists and there are commits):', error.message);
        throw error;
    }
}

module.exports = {
    createIssue,
    createPullRequest
};
