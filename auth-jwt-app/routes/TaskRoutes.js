const Task = require('../models/Task');

// Fungsi untuk membuat tugas baru
const createTaskHandler = async (request, reply) => {
  // Middleware sudah memastikan user login dan menambahkan data ke request.user
  const { title, description } = request.body;
  const userId = request.user.id; // Ambil ID user dari token yang sudah diverifikasi

  try {
    // Buat tugas baru dengan model Task
    const newTask = new Task({
      title,
      description,
      user: userId, // Hubungkan tugas ini dengan user yang sedang login
    });

    // Simpan tugas ke database
    const task = await newTask.save();

    // Kirim response dengan status 201 (Created)
    reply.status(201).send(task);

  } catch (error) {
    console.error(error.message);
    reply.status(500).send({ message: 'Terjadi kesalahan pada server' });
  }
};

// Fungsi untuk mendapatkan semua tugas milik user yang sedang login
const getTasksHandler = async (request, reply) => {
  try {
    // Ambil ID user dari token yang sudah diverifikasi oleh middleware
    const userId = request.user.id;

    // Cari semua tugas di database yang field 'user'-nya sama dengan userId
    const tasks = await Task.find({ user: userId });

    // Kirim daftar tugas sebagai response
    reply.send(tasks);

  } catch (error) {
    console.error(error.message);
    reply.status(500).send({ message: 'Terjadi kesalahan pada server' });
  }
};


// Fungsi untuk memperbarui tugas
const updateTaskHandler = async (request, reply) => {
  // Ambil ID tugas dari parameter URL
  const { id } = request.params;
  // Ambil data baru dari body request
  const { title, description, completed } = request.body;
  // Ambil ID user dari token
  const userId = request.user.id;

  try {
    // Cari dan perbarui tugas
    // Kriteria: ID tugas harus cocok DAN milik user yang sedang login
    let task = await Task.findOne({ _id: id, user: userId });

    if (!task) {
      return reply.status(404).send({ message: 'Tugas tidak ditemukan' });
    }

    // Perbarui field dengan data baru
    task = await Task.findByIdAndUpdate(
      id,
      { title, description, completed },
      { new: true, runValidators: true } // `new: true` untuk mengembalikan dokumen yang sudah diperbarui
    );

    reply.send(task);

  } catch (error) {
    console.error(error.message);
    reply.status(500).send({ message: 'Terjadi kesalahan pada server' });
  }
};

// Fungsi untuk menghapus tugas
const deleteTaskHandler = async (request, reply) => {
  // Ambil ID tugas dari parameter URL
  const { id } = request.params;
  // Ambil ID user dari token
  const userId = request.user.id;

  try {
    // Cari tugas berdasarkan ID dan user untuk memastikan ini milik user yang login
    const task = await Task.findOne({ _id: id, user: userId });

    if (!task) {
      return reply.status(404).send({ message: 'Tugas tidak ditemukan' });
    }

    // Hapus tugas dari database
    await Task.findByIdAndDelete(id);

    // Kirim response sukses
    reply.send({ message: 'Tugas berhasil dihapus' });

  } catch (error) {
    console.error(error.message);
    reply.status(500).send({ message: 'Terjadi kesalahan pada server' });
  }
};

// Perbarui export untuk menyertakan fungsi baru
module.exports = { createTaskHandler, getTasksHandler, updateTaskHandler, deleteTaskHandler };
