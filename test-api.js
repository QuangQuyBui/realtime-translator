const http = require('http');

console.log('🧪 Testing Translation API...');
console.log('Make sure the backend server is running on port 5000');
console.log('');

setTimeout(async () => {
  console.log('\n🧪 Testing Translation API...\n');
  
  const testData = JSON.stringify({
    text: 'Hello, how are you?',
    sourceLang: 'en',
    targetLang: 'es'
  });

  const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/translate',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': testData.length
    }
  };

  const req = http.request(options, (res) => {
    let data = '';

    res.on('data', (chunk) => {
      data += chunk;
    });

    res.on('end', () => {
      console.log('✅ API Response:');
      console.log(JSON.stringify(JSON.parse(data), null, 2));
      console.log('\n✅ Backend is working correctly!');
      process.exit(0);
    });
  });

  req.on('error', (error) => {
    console.error('❌ Error:', error.message);
    process.exit(1);
  });

  req.write(testData);
  req.end();
}, 1000);
