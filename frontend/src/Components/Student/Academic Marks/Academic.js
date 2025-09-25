import React, { useEffect, useState } from 'react'
import './Academic.css'
import axios from 'axios';

function Academic() {
const[hi,setHi]=useState([])

    const id = localStorage.getItem("id");
    console.log(id);
       useEffect(()=>{
    axios.post(`http://localhost:3002/findbyid/${id}`)
    .then((result)=>{
      console.log(result);
      setHi(result.data.data)
    })
    .catch((error)=>{
      console.log(error)
    })

    axios.get(`http://localhost:3002/marksfindone/${id}`)
    .then((result)=>{
     console.log("marks",result);
     setHi(result.data.data)
    })
    .catch((error)=>{
      console.log(error)
    })
     
  },[])

  return (
    <div>
      <table className='name-reg'><tr>
   <td>Name:</td>
   <td>{hi?.studentid?.name}</td>
   </tr>
   <tr> 
    <td>StudentId Number:</td>
    <td>{hi?.studentid?.studid}</td>
   </tr>
   </table>


<table class="marks-table">
  <center>
  <thead>
    <tr>
      <th scope="col"></th>
      <th scope="col">Subjects</th>
      <th scope="col">Marks</th>
    </tr>
  </thead>
  <tbody>
    <tr>    
      <th scope="row">1</th>
      <td>Tamil</td>
      <td>{hi?.tamil}</td>
    </tr>
    <tr>
      <th scope="row">2</th>
      <td>English</td>
      <td>{hi?.english}</td>
    </tr>
    <tr>
      <th scope="row">3</th>
      <td>Maths</td>
      <td>{hi?.maths}</td>
    </tr>
    <tr>
      <th scope="row">4</th>
      <td>Science</td>
      <td>{hi?.science}</td>
    </tr>
    <tr>
      <th scope="row">5</th>
      <td>Social</td>
      <td>{hi?.social}</td>   
    </tr>
    <tr>
      <th scope="row"></th>
      <td><b>Total Marks</b></td>
      <td>{hi?.total}</td>   
    </tr>

  </tbody>
  </center>
</table>
<br/>
<br/>
<br/>
    </div>
  )
}

export default Academic
