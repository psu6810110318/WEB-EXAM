import { useState, useEffect } from 'react';

function App() {
  const [secretInput, setSecretInput] = useState('');
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState('');
  
  const [highlightedUserId, setHighlightedUserId] = useState(null);

  const API_URL = 'http://localhost:3000/api/users';

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API_URL}/list`);
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);
  
  const handleCheckIn = async () => {
    if (!secretInput.trim()) {
      setMessage('กรุณากรอก Secret ก่อนกด OK');
      return;
    }

    try {
      const res = await fetch(`${API_URL}/checkin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secret: secretInput }),
      });

      if (res.ok) {
        const data = await res.json();
        setMessage('เช็คอินคอมพลีท'); 
        setHighlightedUserId(data.user.id); 
        setSecretInput(''); 
        fetchUsers(); 
      } else {
        setMessage('Secret ผิดพลาด หรือไม่มีในระบบ');
        setHighlightedUserId(null); 
      }
    } catch (error) {
      setMessage('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h2 style={{ textAlign: 'center' }}>ระบบลงเวลา (Check-in)</h2>

      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="กรอก Secret ของคุณ..." 
          value={secretInput}
          onChange={(e) => setSecretInput(e.target.value)}
          style={{ flex: 1, padding: '10px', fontSize: '16px' }}
        />
        <button 
          onClick={handleCheckIn}
          style={{ padding: '10px 20px', fontSize: '16px', background: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          OK
        </button>
      </div>
      {message && (
        <div style={{ padding: '10px', marginBottom: '20px', background: message === 'เช็คอินคอมพลีท' ? '#d4edda' : '#f8d7da', color: message === 'เช็คอินคอมพลีท' ? '#155724' : '#721c24', borderRadius: '5px', textAlign: 'center' }}>
          <strong>{message}</strong>
        </div>
      )}

      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ background: '#f4f4f4', textAlign: 'left' }}>
            <th style={{ padding: '12px', border: '1px solid #ddd' }}>ชื่อ (Display Name)</th>
            <th style={{ padding: '12px', border: '1px solid #ddd' }}>เวลาเช็คอิน (Last Check-in)</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr 
              key={user.id} 
              style={{ 
                background: user.id === highlightedUserId ? '#fff3cd' : 'transparent',
                fontWeight: user.id === highlightedUserId ? 'bold' : 'normal',
                transition: 'background-color 0.5s'
              }}
            >
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>{user.display_name}</td>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                {user.lastcheckin ? new Date(user.lastcheckin).toLocaleString('th-TH') : 'ยังไม่เคยเช็คอิน'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
