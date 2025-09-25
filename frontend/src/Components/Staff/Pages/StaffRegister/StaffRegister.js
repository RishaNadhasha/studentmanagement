import React, { useState } from 'react';
import './StaffRegister.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function StaffRegister() {
  const [data, setData] = useState({
    image: null,
    username: '',
    staffid: '',
    email: '',
    subject: '',
    phone: '',
    password: '',
    confirmpassword: ''
  });
  const navigate = useNavigate();


  const inputChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleFile = (e) => {
    setData({ ...data, image: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (data.password !== data.confirmpassword) {
      alert('Passwords do not match!');
      return;
    }

    const info = new FormData()
    info.append("username", data.username)
    info.append("staffid", data.staffid)
    info.append("email", data.email)
    info.append("subject", data.subject)
    info.append('phone', data.phone)
    info.append('password', data.password)
    info.append('confirmpassword', data.confirmpassword)
    info.append("image", data.image)
    console.log("Registered succesfully", info);
    axios.post("http://localhost:3002/staffreg", info)
      .then((result) => {
        console.log(result);
         setData(result.data.data);
      })
      .catch((error) => {
        console.log(error);
      })
    alert('Registration successful! you can now log in')
    navigate('/stafflogin')
  };


  return (
    <div className='staff-register-container'>
      <form onSubmit={handleSubmit}>
          <h1 style={{ textAlign: 'center', color: 'black', marginBottom: '20px' }}>STAFF REGISTRATION FORM</h1>
          <table className="table1">
            <tbody>
              <tr><td>IMAGE:</td>
                <td><input type="file" name="image" onChange={handleFile} /></td></tr>
              <tr><td>USERNAME:</td>
                <td><input type="text" onChange={inputChange} name='username' value={data.username} /></td>
              </tr>
              <tr><td>STAFF ID NUMBER:</td>
                <td><input type="number" onChange={inputChange} name='staffid' value={data.staffid} /></td>
              </tr>
              <tr><td>EMAIL:</td>
                <td><input type="email" onChange={inputChange} name='email' value={data.email} /></td>
              </tr>
              <tr><td>SUBJECT:</td>
                <td><input type="text" onChange={inputChange} name='subject' value={data.subject} /></td>
              </tr>
              <tr><td>PHONE:</td>
                <td><input type="number" onChange={inputChange} name='phone' value={data.phone} /></td>
              </tr>
              <tr><td>PASSWORD:</td>
                <td><input type="password" onChange={inputChange} name='password' value={data.password} /></td>
              </tr>
              <tr><td>CONFIRM PASSWORD:</td>
                <td><input type="password" onChange={inputChange} name='confirmpassword' value={data.confirmpassword} /></td>
              </tr>
            <tr>
              <td colSpan="2" style={{ textAlign: 'center' }}>
                <p>Already registered? <Link className="studentreglink" to="/stafflogin">Login</Link></p>
              </td>
            </tr>
            <tr>
              <td colSpan="2" style={{ textAlign: 'center' }}>
                <button type="submit" className="studentregbutton">SUBMIT</button>
              </td>
            </tr>
            </tbody>
          </table>
      </form>
    </div>
  );
}

export default StaffRegister;
