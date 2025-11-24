require('dotenv').config();
const fastify = require('fastify')({ logger: true });
const connectDB = require('./config/db');
const { registerHandler, loginHandler, getProfileHandler } = require('./routes/UserRoutes'); // Import getProfileHandler
const { createTaskHandler, getTasksHandler, updateTaskHandler, deleteTaskHandler } = require('./routes/TaskRoutes'); 
const authMiddleware = require('./middleware/auth'); // Import middleware

fastify.register(require('@fastify/cors'), {
  origin: '*', // Izinkan akses dari semua origin. Untuk produksi, spesifikasikan domain frontend Anda.
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
});

// Hubungkan ke database
connectDB();

// Route untuk registrasi
fastify.post('/api/users/register', registerHandler);

// Route untuk login
fastify.post('/api/users/login', loginHandler);

fastify.get('/api/users/me', { preHandler: authMiddleware }, getProfileHandler);

fastify.post('/api/tasks', { preHandler: authMiddleware }, createTaskHandler);

fastify.get('/api/tasks', { preHandler: authMiddleware }, getTasksHandler);

fastify.put('/api/tasks/:id', { preHandler: authMiddleware }, updateTaskHandler);

fastify.delete('/api/tasks/:id', { preHandler: authMiddleware }, deleteTaskHandler);

// Route tes sederhana
fastify.get('/', async (request, reply) => {
  return { message: 'API Autentikasi JWT Berjalan!' };
});

// Fungsi untuk menjalankan server
const start = async () => {
  try {
    await fastify.listen({ port: process.env.PORT || 3000 });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();