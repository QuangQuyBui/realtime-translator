# Real-time Multi-Language Translator

A modern web application that provides real-time translation between multiple languages using a free and open-source translation API.

## Features

- **Real-time Translation**: Translates text as you type with intelligent debouncing
- **12+ Languages**: Support for English, Spanish, French, German, Italian, Portuguese, Russian, Japanese, Korean, Chinese, Arabic, and Hindi
- **Auto Language Detection**: Automatically detects the source language
- **Language Swap**: Quickly swap source and target languages
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Character Counter**: Track the length of your text
- **Clean UI**: Modern, gradient-based interface with smooth animations

## Tech Stack

### Frontend
- React 18
- CSS3 with modern features
- Fetch API for HTTP requests

### Backend
- Node.js
- Express.js
- LibreTranslate API (free, open-source)

## Installation

1. Install all dependencies:
```bash
npm run install-all
```

Or install separately:
```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend && npm install
```

## Running the Application

### Development Mode (Both servers)
```bash
npm run dev
```

This will start:
- Backend API on http://localhost:5000
- Frontend on http://localhost:3000

### Run Separately

Backend only:
```bash
npm run server
```

Frontend only:
```bash
npm run client
```

## API Endpoints

### POST /api/translate
Translate text from source to target language.

**Request Body:**
```json
{
  "text": "Hello world",
  "sourceLang": "en",
  "targetLang": "es"
}
```

**Response:**
```json
{
  "translatedText": "Hola mundo",
  "sourceLang": "en",
  "targetLang": "es"
}
```

### POST /api/translate/detect
Detect the language of provided text.

**Request Body:**
```json
{
  "text": "Bonjour"
}
```

**Response:**
```json
{
  "language": "fr"
}
```

## Usage

1. Select source and target languages from the dropdowns
2. Type or paste text into the left text area
3. Translation appears automatically in the right text area
4. Use the swap button (⇄) to quickly reverse languages
5. Click "Clear" to reset both text areas

## Translation Service

This application uses **MyMemory Translation API**, a free translation service that doesn't require an API key. It provides good quality translations for common language pairs.

**Note**: Auto language detection has limited accuracy. For best results, manually select the source language.

For production use with higher volumes, consider:
- Google Cloud Translation API
- DeepL API (best quality)
- Microsoft Translator API

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
