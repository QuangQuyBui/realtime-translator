const express = require('express');
const cors = require('cors');
const translateRouter = require('./routes/translate');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/translate', translateRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Translation API is running' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
  console.log(`Access from outside: http://<your-ip>:${PORT}`);
});
