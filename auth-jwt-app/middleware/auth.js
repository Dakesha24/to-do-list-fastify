const jwt = require('jsonwebtoken');

const authMiddleware = async (request, reply) => {
  // 1. Cek apakah ada header Authorization
  const authHeader = request.headers.authorization;
  if (!authHeader) {
    return reply.status(401).send({ message: 'Akses ditolak, token tidak ditemukan' });
  }

  // 2. Header harus berformat "Bearer <token>"
  const token = authHeader.split(' ')[1];
  if (!token) {
    return reply.status(401).send({ message: 'Format token salah, harus menggunakan Bearer' });
  }

  try {
    // 3. Verifikasi token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Jika token valid, tambahkan data user ke request object
    // Sehingga handler berikutnya bisa menggunakannya
    request.user = decoded.user;
    
  } catch (error) {
    return reply.status(401).send({ message: 'Token tidak valid' });
  }
};

module.exports = authMiddleware;