import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Tasks({ onLogout, onGoToProfile }) {
  const [tasks, setTasks] = useState([]); // State untuk menyimpan daftar tugas
  const [loading, setLoading] = useState(true); // State untuk menampilkan indikator loading
  const [error, setError] = useState(''); // State untuk menampilkan pesan error

  const [newTask, setNewTask] = useState({ title: '', description: '' });

  // useEffect akan dijalankan sekali saat komponen pertama kali dimuat
  useEffect(() => {
    const fetchTasks = async () => {
      const token = localStorage.getItem('token');

      if (!token) {
        setError('Token tidak ditemukan, silakan login kembali.');
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get('http://localhost:3000/api/tasks', {
          headers: {
            Authorization: `Bearer ${token}`, // Kirim token untuk autentikasi
          },
        });
        setTasks(response.data); // Simpan daftar tugas ke state
      } catch (err) {
        setError(err.response?.data?.message || 'Gagal mengambil data tugas');
      } finally {
        setLoading(false); // Matikan indikator loading, baik sukses maupun error
      }
    };

    fetchTasks();
  }, []); // [] memastikan useEffect hanya dijalankan sekali

  const handleCreateTask = async (e) => {
    e.preventDefault(); // Mencegah halaman refresh
    const token = localStorage.getItem('token');

    if (!newTask.title.trim()) {
      alert('Judul tugas tidak boleh kosong!');
      return;
    }

    try {
      const response = await axios.post('http://localhost:3000/api/tasks', newTask, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Tambahkan tugas baru ke state tanpa perlu fetch ulang
      setTasks([...tasks, response.data]);
      // Kosongkan form
      setNewTask({ title: '', description: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal membuat tugas');
    }
  };

  const handleUpdateTask = async (taskId, currentStatus) => {
    const token = localStorage.getItem('token');

    // Kita akan mengirim status yang baru (kebalikan dari status sekarang)
    const updatedStatus = !currentStatus;

    try {
      // Kirim request PUT ke backend untuk memperbarui status
      const response = await axios.put(`http://localhost:3000/api/tasks/${taskId}`, {
        completed: updatedStatus,
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Update state dengan data tugas yang sudah diperbarui dari server
      setTasks(tasks.map((task) =>
        task._id === taskId ? response.data : task
      ));

    } catch (err) {
      setError(err.response?.data?.message || 'Gagal memperbarui tugas');
    }
  };

  const handleDelete = async (taskId) => {
    // Tampilkan konfirmasi sebelum menghapus
    if (!window.confirm('Apakah Anda yakin ingin menghapus tugas ini?')) {
      return; // Batal jika user menekan "Cancel"
    }

    const token = localStorage.getItem('token');

    try {
      // Kirim request DELETE ke backend
      await axios.delete(`http://localhost:3000/api/tasks/${taskId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Hapus tugas dari state tanpa perlu fetch ulang
      setTasks(tasks.filter((task) => task._id !== taskId));

    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menghapus tugas');
    }
  };

  return (
    <div className="container">
      <h2>Daftar Tugas Saya</h2>

      <form onSubmit={handleCreateTask} style={{ border: '1px solid #ddd', padding: '1rem', marginBottom: '2rem', borderRadius: '4px' }}>
        <h3>Buat Tugas Baru</h3>
        <div className="form-group">
          <label>Judul</label>
          <input
            type="text"
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label>Deskripsi</label>
          <input
            type="text"
            value={newTask.description}
            onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
          />
        </div>
        <button type="submit">Tambah Tugas</button>
      </form>

      {/* Tampilkan indikator loading */}
      {loading && <p>Mengambil data...</p>}

      {/* Tampilkan pesan error jika ada */}
      {error && <p className="error">{error}</p>}

      {/* Tampilkan daftar tugas jika sudah tidak loading dan tidak ada error */}
      {!loading && !error && (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <li key={task._id} style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem', borderRadius: '4px' }}>
                <h4>{task.title}</h4>
                <p>{task.description}</p>
                <p>Status: {task.completed ? 'Selesai' : 'Belum Selesai'}</p>

                <button
                  onClick={() => handleUpdateTask(task._id, task.completed)}
                  style={{ backgroundColor: task.completed ? '#ffc107' : '#28a745', color: 'white', marginRight: '0.5rem' }}
                >
                  {task.completed ? 'Tandai Belum Selesai' : 'Tandai Selesai'}
                </button>
                <button onClick={() => handleDelete(task._id)} style={{ backgroundColor: '#dc3545', color: 'white' }}>
                  Hapus
                </button>
              </li>
            ))
          ) : (
            <p>Belum ada tugas. Buat tugas baru!</p>
          )}
        </ul>
      )}

      {/* Tombol navigasi */}
      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <button onClick={onGoToProfile} style={{ marginRight: '1rem' }}>
          Lihat Profil
        </button>
        <button onClick={onLogout} style={{ backgroundColor: '#dc3545' }}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Tasks;