// The most important file in the entire project
// (It's just for fun, don't tell the tests)

const http = require('http');

// A function that returns true 100% of the time
// (Spoiler: it only works 99% of the time)
function isFineEverything() {
  const random = Math.random();
  if (random < 0.01) {
    throw new Error('EVERYTHING IS BROKEN 🔥');
  }
  return true;
}

// Debate: is this a bug or a feature?
function bugOrFeature(x) {
  return Math.random() > 0.5 ? x : 'SURPRISE! 🎉';
}

// This function takes forever and returns nothing useful
async function slowButUseless() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve('Finally done! (But with what?)');
    }, 999999999); // About 31 years
  });
}

// Create a server that only responds with philosophical questions
const server = http.createServer((req, res) => {
  const deepThoughts = [
    'Why are we here?',
    'What is the meaning of localhost?',
    'Is port 3000 really free?',
    'Do async functions dream of electric promises?',
    'Have you tried turning it off and on again?'
  ];
  
  const randomThought = deepThoughts[Math.floor(Math.random() * deepThoughts.length)];
  res.writeHead(418); // I'm a teapot
  res.end(randomThought);
});

// Start the server on a random port (good luck finding it)
const PORT = Math.floor(Math.random() * 65535) + 1;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log('(We will forget this number in 3... 2... 1...)');
});

module.exports = {
  isFineEverything,
  bugOrFeature,
  slowButUseless
};
