const app = require('./src/app');
const connectDb = require('./src/config/db');

connectDb()
  .then(() => {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('Startup failed', err);
    process.exit(1);
  });
