import React, { useState, useEffect } from 'react';
import Register from './components/Register.jsx';
import Login from './components/Login.jsx';
import Profile from './components/Profile.jsx';
import Tasks from './components/Tasks.jsx';

function App() {
  // State untuk menentukan apakah pengguna sudah login
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  // State untuk beralih antara register dan login (jika belum login)
  const [currentView, setCurrentView] = useState('login');
  const [currentLoggedInView, setCurrentLoggedInView] = useState('tasks'); // 'tasks' atau 'profile' untuk yang sudah login


  // useEffect dijalankan sekali saat komponen pertama kali dimuat
  useEffect(() => {
    // Cek apakah ada token di localStorage saat aplikasi dibuka
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true); // Jika ada, anggap pengguna sudah login
    }
  }, []); // [] memastikan ini hanya dijalankan sekali

  // Fungsi untuk dipanggil saat login berhasil
  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setCurrentLoggedInView('tasks');
  };

  // Fungsi untuk dipanggil saat logout
  const handleLogout = () => {
    localStorage.removeItem('token'); // Hapus token dari localStorage
    setIsLoggedIn(false); // Ubah status menjadi belum login
    setCurrentLoggedInView('tasks');
  };

  // --- RENDER KOMPONEN BERDASARKAN STATUS ---

  // Jika pengguna sudah login, tampilkan halaman profil
  if (isLoggedIn) {
    if (currentLoggedInView === 'profile') {
      return <Profile onLogout={handleLogout} onBackToTasks={() => setCurrentLoggedInView('tasks')} />;
    }
    return <Tasks onLogout={handleLogout} onGoToProfile={() => setCurrentLoggedInView('profile')} />;
  }

  // Jika belum login, tampilkan form login atau register
  return (
    <div>
      {currentView === 'register' ? (
        <Register />
      ) : (
        <Login onLoginSuccess={handleLoginSuccess} />
      )}

      {/* Tombol untuk beralih antara login dan register */}
      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
        {currentView === 'register' ? (
          <p>
            Sudah punya akun?{' '}
            <button onClick={() => setCurrentView('login')} style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer' }}>
              Masuk di sini
            </button>
          </p>
        ) : (
          <p>
            Belum punya akun?{' '}
            <button onClick={() => setCurrentView('register')} style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer' }}>
              Daftar di sini
            </button>
          </p>
        )}
      </div>
    </div>

    
  );
}

export default App;