import React, { useState } from 'react'
import './AdminLogin.css'
import { useNavigate } from 'react-router-dom';

function AdminLogin() {
  const [data, setData] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const inputChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (data.username === "admin" && data.password === "admin@123") {
      console.log('Login success:', data);
      navigate("/adminhomepage");   // ✅ navigate only if login is valid
    } else {
      alert("Invalid username or password");
    }
  };

  const handleClear = () => {
    setData({ username: '', password: '' });
  };

  return (
    <div className='staff-login-container'>
      <form onSubmit={handleSubmit}>
        <h1 style={{ textAlign: 'center', color: 'black', marginBottom: '20px' }}>
          ADMIN LOGIN
        </h1>
        <table>
          <tbody>
            <tr>
              <td>USERNAME:</td>
              <td>
                <input
                  type="text"
                  onChange={inputChange}
                  name='username'
                  value={data.username}
                />
              </td>
            </tr>
            <tr>
              <td>PASSWORD:</td>
              <td>
                <input
                  type="password"
                  onChange={inputChange}
                  name='password'
                  value={data.password}
                />
              </td>
            </tr>
            <tr>
              <td>
                <button type="submit" className="log">Submit</button>
              </td>
              <td>
                <button type="button" className="Clear" onClick={handleClear}>
                  Clear
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </form>
    </div>
  )
}

export default AdminLogin;
