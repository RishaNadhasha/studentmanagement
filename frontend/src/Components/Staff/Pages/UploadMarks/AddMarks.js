import React, { useEffect, useState } from 'react';
import './AddMarks.css';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
function AddMarks() {
  const {id}=useParams();
  const navigate=useNavigate()
  const [data, setData] = useState({
    studentid:'',
    tamil: '',
    english: '',
    maths: '',
    science: '',
    social: '',
    total:''
  });
  
   
  const inputChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const userdata=()=>{
    axios.post(`http://localhost:3002/findbyid/${id}`)
    .then((result)=>{
      console.log(result);
      setData(result.data.data);
    })
    .catch((error)=>{
      console.log(error);
    })
  };

  useEffect(()=>{
    userdata()
  },[])

 const handleSubmit = (e) => {
  e.preventDefault();
  axios.post(`http://localhost:3002/marksreg/${id}`,data)
  .then((result)=>{ 
    console.log(result); 
    setData({
       studentid:'',
    tamil: '',
    english: '',
    maths: '',
    science: '',
    social: '',
    total:''
    })
    alert("Marks added successfully!")
   navigate("/uploadmarks")
  })
  .catch((error)=>{
    console.log(error);
  })
 }


  const handleClear = () => {
    setData({
      tamil: '',
      english: '',
      maths: '',
      science: '',
      social: '',
      total: ''
    });
  };

  return (
    <div>
      <br/>
            <table className='table4'>
            <tr><td> NAME:</td>
            <td> {data.name}</td></tr>
            <tr><td>CLASS:</td>
            <td> {data.class}</td></tr>
            <tr><td> STUDID:</td>
            <td> {data.studid}</td></tr>
          </table>
      <form onSubmit={handleSubmit}>
        <div>
          <table border="5" className="table2">
            <tbody>
              <tr><th>SUBJECTS</th><th>MARKS</th></tr>
              <tr><td>TAMIL:</td><td><input type="number" onChange={inputChange} name="tamil" value={data.tamil} /></td></tr>
              <tr><td>ENGLISH:</td><td><input type="number" onChange={inputChange} name="english" value={data.english} /></td></tr>
              <tr><td>MATHS:</td><td><input type="number" onChange={inputChange} name="maths" value={data.maths} /></td></tr>
              <tr><td>SCIENCE:</td><td><input type="number" onChange={inputChange} name="science" value={data.science} /></td></tr>
              <tr><td>SOCIAL:</td><td><input type="number" onChange={inputChange} name="social" value={data.social} /></td></tr>
              <tr><td>TOTAL:</td><td><input type="number" onChange={inputChange}name="total" value={data.total}  /></td></tr>
              <tr>
                <td><button type="submit" className="Submit">Submit</button></td>
                <td><button type="button" className="Clear" onClick={handleClear}>Clear</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </form>
    </div>
  );
}

export default AddMarks;
