const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const registerHandler = async (request, reply) => {
  const { name, email, password } = request.body;

  try {
    // 1. Cek apakah pengguna sudah ada
    let user = await User.findOne({ email });
    if (user) {
      return reply.status(400).send({ message: 'Pengguna dengan email ini sudah terdaftar' });
    }

    // 2. Buat pengguna baru
    user = new User({
      name,
      email,
      password,
    });

    // 3. Hash password sebelum disimpan
    const salt = await bcrypt.genSalt(10); // Generate salt
    user.password = await bcrypt.hash(password, salt); // Hash password

    // 4. Simpan pengguna ke database
    await user.save();

    // 5. Kirim response (tanpa password)
    reply.status(201).send({
      message: 'Pengguna berhasil didaftarkan',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error(error.message);
    reply.status(500).send({ message: 'Terjadi kesalahan pada server' });
  }
};

// Fungsi untuk login pengguna
const loginHandler = async (request, reply) => {
  const { email, password } = request.body;

  try {
    // 1. Cari pengguna berdasarkan email
    const user = await User.findOne({ email });
    if (!user) {
      return reply.status(400).send({ message: 'Email atau password salah' });
    }

    // 2. Bandingkan password yang dimasukkan dengan password yang sudah di-hash
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return reply.status(400).send({ message: 'Email atau password salah' });
    }

    // 3. Jika cocok, buat JWT
    const payload = {
      user: {
        id: user.id, // Ambil ID unik pengguna
        name: user.name,
      },
    };

    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET, // Gunakan kunci rahasia dari .env
      { expiresIn: '1h' } // Token akan kadaluarsa dalam 1 jam
    );

    // 4. Kirim token ke client
    reply.send({ token });
  } catch (error) {
    console.error(error.message);
    reply.status(500).send({ message: 'Terjadi kesalahan pada server' });
  }
};

const getProfileHandler = async (request, reply) => {
  // Data pengguna sudah disisipkan oleh middleware di request.user
  reply.send(request.user);
};

module.exports = { registerHandler, loginHandler, getProfileHandler};