const http = require('http');

// Returns true indicating all checks passed
function isFineEverything() {
  return true;
}

// Returns the input value
function bugOrFeature(x) {
  return x;
}

// Returns a resolved promise immediately
async function slowButUseless() {
  return Promise.resolve('Done');
}

// Create a server that responds with JSON
const server = http.createServer((req, res) => {
  try {
    const responses = [
      'Why are we here?',
      'What is the meaning of localhost?',
      'Is port 3000 really free?',
      'Do async functions dream of electric promises?',
      'Have you tried turning it off and on again?'
    ];
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: randomResponse }));
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Internal server error' }));
  }
});

// Start server only if this module is run directly
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  
  server.on('error', (err) => {
    console.error('Server error:', err.message);
    process.exit(1);
  });
  
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = {
  isFineEverything,
  bugOrFeature,
  slowButUseless,
  server
};
