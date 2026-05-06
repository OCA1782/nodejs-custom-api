require('dotenv').config();

const app = require('./app');
const { testDatabaseConnection } = require('./config/db');

const port = Number(process.env.PORT) || 3000;

async function startServer() {
  try {
    await testDatabaseConnection();

    app.listen(port, () => {
      console.log(`Sunucu çalışıyor: http://localhost:${port}`);
      console.log(`Swagger UI: http://localhost:${port}/api-docs`);
    });
  } catch (error) {
    console.error('Uygulama başlatılamadı. DB bağlantısını kontrol et.', error);
    process.exit(1);
  }
}

startServer();
