import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Profile() {
    const[hi,setHi]=useState({})
 const id=localStorage.getItem("staffid");
  console.log(id);
 useEffect(()=>{
    axios.get(`http://localhost:3002/stafffindbyid/${id}`)
       .then((result)=>{
      console.log(result);
      setHi(result.data.data);
    })
    .catch((error)=>{
      console.log(error);
    })
 },[])
  return (
   <div>
              <br/>
              <img src={`http://localhost:3002/imgupload/${hi.image?.filename}`} style={{ width: '150px', height: '150px' }} /><br />
              {hi.username}<br />
              {hi.staffid}<br/>
              {hi.email}<br />
              {hi.subject}<br />
              {hi.phone}<br />
              {hi.RegisterDate}<br/>              

              <br/>
    </div>
  )
}

export default Profile
