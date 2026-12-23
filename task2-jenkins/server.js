const { createServer } = require('./app');

const PORT = process.env.PORT || 3000;

createServer().listen(PORT, () => {
  console.log(`Pipeline Pulse is beating on http://localhost:${PORT}`);
});
