const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Judul tugas wajib diisi'],
  },
  description: {
    type: String,
    required: false,
  },
  completed: {
    type: Boolean,
    default: false,
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Merujuk ke model 'User'
    required: true,
  },
}, {
  timestamps: true // Otomatis menambahkan createdAt dan updatedAt
});

module.exports = mongoose.model('Task', TaskSchema);