require('dotenv').config()

const express = require("express");

const app = express();

const port = 4000;

const githubData = {
  "login": "udaybhardwaj09",
  "id": 218752563,
  "node_id": "U_kgDODQnmMw",
  "avatar_url": "https://avatars.githubusercontent.com/u/218752563?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/udaybhardwaj09",
  "html_url": "https://github.com/udaybhardwaj09",
  "followers_url": "https://api.github.com/users/udaybhardwaj09/followers",
  "following_url": "https://api.github.com/users/udaybhardwaj09/following{/other_user}",
  "gists_url": "https://api.github.com/users/udaybhardwaj09/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/udaybhardwaj09/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/udaybhardwaj09/subscriptions",
  "organizations_url": "https://api.github.com/users/udaybhardwaj09/orgs",
  "repos_url": "https://api.github.com/users/udaybhardwaj09/repos",
  "events_url": "https://api.github.com/users/udaybhardwaj09/events{/privacy}",
  "received_events_url": "https://api.github.com/users/udaybhardwaj09/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Uday Bhardwaj",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 8,
  "public_gists": 0,
  "followers": 0,
  "following": 1,
  "created_at": "2025-07-01T09:35:42Z",
  "updated_at": "2026-12-12T09:11:57Z"
}

app.get('/', (req, res) => {
    res.send('Hello World');
})

app.get('/twitter', (req, res) => {
    res.send('udayCode.com');
})

app.get('/youtube', (req, res) => {
    res.send("<h2>Chai aur code<h2>");
})

app.get('/github', (req, res) => {
    res.json(githubData);
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${process.env.PORT}`);
})