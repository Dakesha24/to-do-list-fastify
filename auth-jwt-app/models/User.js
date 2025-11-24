const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Mohon masukkan nama Anda'],
  },
  email: {
    type: String,
    required: [true, 'Mohon masukkan email Anda'],
    unique: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Mohon masukkan email yang valid',
    ],
  },
  password: {
    type: String,
    required: [true, 'Mohon masukkan password'],
    minlength: 6,
  },
}, {
  timestamps: true
});

module.exports = mongoose.model('User', UserSchema);