import React, { useState } from 'react';
import './StudentLogin.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function StudentLogin() {
    const [hi, SetHi] = useState({ studid: '', password: '' });
    const navigate = useNavigate();

    const hello = (e) => {
        const { name, value } = e.target;
        SetHi({ ...hi, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post("http://localhost:3002/studlogin", hi)
            .then((result) => {
                console.log("logged in",result.data.data._id);
                localStorage.setItem("id",result.data.data._id)
                  alert('Successfully Logged in');
        navigate('/stud');
            })
            .catch((error) => {
                console.log(error);
                alert('invalid stuid or password ')
            })
      
    };

    return (
        <div className='student-login-container'>
            <p>Please enter your,</p>
            <form onSubmit={handleSubmit}>
                <table>
                    <tbody>
                        <tr>
                            <td>STUDENT ID:</td>
                            <td><input type="number" name="studid" onChange={hello} value={hi.studid} /></td>
                        </tr>
                        <tr>
                            <td>PASSWORD:</td>
                            <td><input type="password" name="password" onChange={hello} value={hi.password} /></td>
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

export default StudentLogin;
