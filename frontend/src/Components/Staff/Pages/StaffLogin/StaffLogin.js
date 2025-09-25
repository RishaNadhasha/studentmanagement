 import './StaffLogin.css';
import {  useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';


function StaffLogin() {
  const [hi, setHi] = useState({ staffid: '', password: '' });
  const navigate = useNavigate();

  const inputChange = (e) => {
    const { name, value } = e.target;
    setHi({ ...hi, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:3002/stafflog",hi)
    .then((result)=>{
      console.log("logged in",result.data.data._id);
      localStorage.setItem("staffid",result.data.data._id)
      alert('Successfully Logged in');
      navigate('/staff');
    })
   
    .catch((error)=>{
      console.log(error);
      alert("invalid staffid or password")
    })
  };


    return (
        <div className='student-login-container'>
            <p>Please enter your,</p>
            <form onSubmit={handleSubmit}>
                <table>
                    <tbody>
                        <tr>
                            <td>STAFF ID:</td>
                            <td><input type="number" name="staffid" onChange={inputChange} value={hi.staffid} /></td>
                        </tr>
                        <tr>
                            <td>PASSWORD:</td>
                            <td><input type="password" name="password" onChange={inputChange} value={hi.password} /></td>
                        </tr>
                        <tr>
                            <td colSpan="2" className='buttons'>
                                <button type="submit" className='login'>Login</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </form>
        </div>
    );
}

export default StaffLogin;
