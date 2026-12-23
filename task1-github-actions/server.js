const { createServer } = require('./app');

const PORT = process.env.PORT || 3000;

createServer().listen(PORT, () => {
  console.log(`Chai Break is brewing on http://localhost:${PORT}`);
});
