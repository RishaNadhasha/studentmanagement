import React, { useState } from 'react';
import './StudentRegister.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function StudentRegister() {
  const [data, setData] = useState({
     image: null,
    name: '',
    studid: '',
    class:'',
    email: '',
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
    info.append("name", data.name)
    info.append("studid", data.studid)
    info.append("class", data.class)
    info.append("email", data.email)
    info.append('phone', data.phone)
    info.append('password', data.password)
    info.append('confirmpassword', data.confirmpassword)
    info.append("image", data.image)
    console.log(" Student Registered succesfully", info);



    axios.post('http://localhost:3002/register', info)
      .then((result) => {
        console.log(result);
        setData(result.data.data);
      })
      .catch((error) => {
        console.log(error);
      })
    alert(' Student Registration successful!');
    navigate('/studview');
  };

  return (
    <div className="student-register-container">
      <form onSubmit={handleSubmit}>
        <h1 style={{ textAlign: 'center', color: 'black', marginBottom: '20px' }}> STUDENT REGISTRATION </h1>
        <table className="table1">
          <tbody>
                          <tr><td>IMAGE:</td>
                <td><input type="file" name="image" onChange={handleFile} /></td></tr>
            <tr>
              <td>USERNAME:</td>
              <td><input type="text" onChange={inputChange} name="name" value={data.name} required /></td>
            </tr>
            <tr>
              <td>STUDENT ID NUMBER:</td>
              <td><input type="number" onChange={inputChange} name="studid" value={data.studid} required /></td>
            </tr>
            <tr>
              <td>CLASS:</td>
              <td><input type="number" onChange={inputChange} name="class" value={data.class} required /></td>
            </tr>
            <tr>
              <td>EMAIL:</td>
              <td><input type="email" onChange={inputChange} name="email" value={data.email} required /></td>
            </tr>
            <tr>
              <td>CONTACT NUMBER:</td>
              <td><input type="number" onChange={inputChange} name="phone" value={data.phone} required /></td>
            </tr>
            <tr>
              <td>PASSWORD:</td>
              <td><input type="password" onChange={inputChange} name="password" value={data.password} required /></td>
            </tr>
            <tr>
              <td>CONFIRM PASSWORD:</td>
              <td><input type="password" onChange={inputChange} name="confirmpassword" value={data.confirmpassword} required /></td>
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

export default StudentRegister;
