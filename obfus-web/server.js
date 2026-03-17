const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const { obfuscateLua } = require('./obfuscator');
const app = express();
const port = 3000;
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(express.static('public'));
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.post('/api/obfuscate', (req, res) => {
  const { code } = req.body;
  const obfuscated = obfuscateLua(code, { junk: 5000 });
  res.json({ obfuscated });
});
app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
