import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Profile({ onLogout, onBackToTasks }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      // Ambil token dari localStorage
      const token = localStorage.getItem('token');

      if (!token) {
        setError('Token tidak ditemukan, silakan login.');
        return;
      }

      try {
        // Kirim request ke endpoint profil dengan header Authorization
        const response = await axios.get('http://localhost:3000/api/users/me', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(response.data); // Simpan data user ke state
      } catch (err) {
        setError(err.response?.data?.message || 'Gagal mengambil data profil');
        console.error(err);
      }
    };

    fetchProfile();
  }, []); // [] memastikan useEffect hanya dijalankan sekali saat komponen dimuat

  const handleLogout = () => {
    onLogout();
  };

  if (error) {
    return <div className="container"><p className="error">{error}</p></div>;
  }

  if (!user) {
    return <div className="container"><p>Loading...</p></div>;
  }

  return (
    <div className="container">
      <h2>Profil Pengguna</h2>
      <p><strong>ID:</strong> {user.id}</p>
      <p><strong>Nama:</strong> {user.name}</p>

      {/* Tambahkan tombol navigasi */}
      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <button onClick={onBackToTasks} style={{ marginRight: '1rem' }}>
          Kembali ke Tugas
        </button>
        <button onClick={onLogout} style={{ backgroundColor: '#dc3545' }}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;