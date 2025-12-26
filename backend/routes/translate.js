const express = require('express');
const router = express.Router();

const MYMEMORY_API = 'https://api.mymemory.translated.net/get';

async function translateText(text, sourceLang, targetLang) {
  try {
    const langPair = `${sourceLang}|${targetLang}`;
    const url = `${MYMEMORY_API}?q=${encodeURIComponent(text)}&langpair=${langPair}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.responseStatus === 200 || data.responseData) {
      return data.responseData.translatedText;
    } else {
      throw new Error('Translation failed');
    }
  } catch (error) {
    console.error('Translation error:', error);
    throw new Error('Translation failed');
  }
}

async function detectLanguage(text) {
  try {
    const url = `https://ws.detectlanguage.com/0.2/detect?q=${encodeURIComponent(text)}&key=demo`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.data && data.data.detections && data.data.detections.length > 0) {
      return data.data.detections[0].language;
    }
    return 'en';
  } catch (error) {
    console.error('Detection error:', error);
    return 'en';
  }
}

router.post('/', async (req, res) => {
  const { text, sourceLang, targetLang } = req.body;

  if (!text || !targetLang) {
    return res.status(400).json({ error: 'Text and target language are required' });
  }

  try {
    const source = sourceLang || await detectLanguage(text);
    const translatedText = await translateText(text, source, targetLang);
    
    res.json({
      translatedText,
      sourceLang: source,
      targetLang
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/detect', async (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'Text is required' });
  }

  try {
    const language = await detectLanguage(text);
    res.json({ language });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
