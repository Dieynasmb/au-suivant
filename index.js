const express = require('express');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Bienvenue sur Au Suivant !'
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    application: 'Au Suivant'
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Au Suivant API démarrée sur le port ${PORT}`);
});
