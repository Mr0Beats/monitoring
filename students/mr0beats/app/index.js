const express = require('express');
const axios = require('axios');
const app = express();

const PORT = process.env.PORT || 3000;
const SITES = [
    { name: 'Google', url: 'https://www.google.com' },
    { name: 'GitHub', url: 'https://www.github.com' },
    { name: 'Ubuntu', url: 'https://ubuntu.com/' }
];

app.get('/', async (req, res) => {
    let results = '<h1>DevOps Status Page 🟢</h1><ul>';
    
    for (const site of SITES) {
        try {
            await axios.get(site.url);
            results += `<li>✅ <b>${site.name}</b> is UP</li>`;
        } catch (error) {
            results += `<li>❌ <b>${site.name}</b> is DOWN</li>`;
        }
    }
    
    results += '</ul><p><i>Auto-deployed via GitHub Actions & Terraform!</i></p>';
    res.send(results);
});

app.listen(PORT, () => {
    console.log(`Status page running on port ${PORT}`);
});
