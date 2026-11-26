import server from './server/index.js';
import Producer from './services/rabbitmq/producer.js';
import cors from 'cors';

const port = process.env.PORT;
const host = process.env.HOST;

// Inisialisasi koneksi RabbitMQ
await Producer.connect();

server.listen(port, () => {
  console.log(`Server running at http://${host}:${port}`);
});
