import React, { useState } from 'react';
import axios from 'axios';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault(); // Mencegah halaman refresh
    try {
      const response = await axios.post('http://localhost:3000/api/users/register', {
        name,
        email,
        password,
      });
      console.log('Registrasi berhasil:', response.data);
      // TODO: Tampilkan pesan sukses atau alihkan ke halaman login
      alert('Registrasi berhasil! Silakan login.');
    } catch (err) {
      // Tangkap error dari backend
      setError(err.response?.data?.message || 'Terjadi kesalahan');
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h2>Registrasi</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nama</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && <p className="error">{error}</p>}
        <button type="submit">Daftar</button>
      </form>
    </div>
  );
}

export default Register;