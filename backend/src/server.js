import { createServer } from 'node:http';
import { handleRequest } from './app.js';

const port = process.env.PORT || 4000;
const server = createServer(handleRequest);

server.listen(port, () => {
  console.log(`Tienda online disponible en http://localhost:${port}`);
});
