import React, { useState, useEffect, useCallback } from 'react';
import './App.css';

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'ru', name: 'Russian' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'zh', name: 'Chinese' },
  { code: 'ar', name: 'Arabic' },
  { code: 'hi', name: 'Hindi' },
];

function App() {
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('es');
  const [isLoading, setIsLoading] = useState(false);
  const [detectedLang, setDetectedLang] = useState('');

  const translateText = useCallback(async (text, source, target) => {
    if (!text.trim()) {
      setTranslatedText('');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          sourceLang: source === 'auto' ? null : source,
          targetLang: target,
        }),
      });

      const data = await response.json();
      setTranslatedText(data.translatedText);
      if (source === 'auto') {
        setDetectedLang(data.sourceLang);
      }
    } catch (error) {
      console.error('Translation error:', error);
      setTranslatedText('Translation failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (sourceText) {
        translateText(sourceText, sourceLang, targetLang);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [sourceText, sourceLang, targetLang, translateText]);

  const handleSwapLanguages = () => {
    if (sourceLang === 'auto') return;
    
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setSourceText(translatedText);
    setTranslatedText(sourceText);
  };

  const handleClear = () => {
    setSourceText('');
    setTranslatedText('');
    setDetectedLang('');
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🌍 Real-time Translator</h1>
        <p>Translate between multiple languages instantly</p>
      </header>

      <div className="translator-container">
        <div className="language-selector">
          <select 
            value={sourceLang} 
            onChange={(e) => setSourceLang(e.target.value)}
            className="lang-select"
          >
            <option value="auto">Detect Language</option>
            {LANGUAGES.map(lang => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>

          <button 
            className="swap-button" 
            onClick={handleSwapLanguages}
            disabled={sourceLang === 'auto'}
            title="Swap languages"
          >
            ⇄
          </button>

          <select 
            value={targetLang} 
            onChange={(e) => setTargetLang(e.target.value)}
            className="lang-select"
          >
            {LANGUAGES.map(lang => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>

        <div className="text-areas">
          <div className="text-panel">
            <div className="panel-header">
              <span>
                {sourceLang === 'auto' && detectedLang 
                  ? `Detected: ${LANGUAGES.find(l => l.code === detectedLang)?.name || detectedLang}`
                  : 'Source Text'}
              </span>
              <button className="clear-button" onClick={handleClear}>Clear</button>
            </div>
            <textarea
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="Type text to translate..."
              className="text-input"
            />
            <div className="char-count">{sourceText.length} characters</div>
          </div>

          <div className="text-panel">
            <div className="panel-header">
              <span>Translation</span>
              {isLoading && <span className="loading">Translating...</span>}
            </div>
            <textarea
              value={translatedText}
              readOnly
              placeholder="Translation will appear here..."
              className="text-output"
            />
            <div className="char-count">{translatedText.length} characters</div>
          </div>
        </div>
      </div>

      <footer className="App-footer">
        <p>Powered by LibreTranslate - Free & Open Source Translation API</p>
      </footer>
    </div>
  );
}

export default App;
