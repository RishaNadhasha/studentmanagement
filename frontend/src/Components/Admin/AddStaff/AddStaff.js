import axios from 'axios';
import './AddStaff.css';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Update() {
  const [hi, setHi] = useState([]);


  const userdata=()=>{
 axios.post('http://localhost:3002/staffview')
      .then((result) => {
        setHi(result.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
   userdata()
  }, []);


  function Del(id) {
    
    axios.post(`http://localhost:3002/staffdelete/${id}`)
      .then((result) => {
       console.log(result);
       userdata()
      })
      .catch((error) => { 
        console.log(error);
      });
  }

  function Approve(id){

    axios.post(`http://localhost:3002/approvestaff/${id}`)
      .then((result) => {
       console.log(result);
       userdata()
       alert(" Staff Approved Successfully")
      })
      .catch((error) => { 
        console.log(error);
      });
  }


  return (
    <div>
      {hi.map((e) => (
        <div key={e._id}>
          <br/>
          <img
            src={`http://localhost:3002/imgupload/${e.image.filename}`}
            style={{ width: '150px', height: '150px' }}
            alt={e.username}
          /><br />
          {e.username}<br />
          {e.staffid}<br/>
          {e.subject}<br/>
          {e.email}<br />
          {e.phone}<br />
          <button type="button" className='approve' onClick={() => Approve(e._id)}>Approve</button>
          <button type="button" className='reject' onClick={() => Del(e._id)}>Reject</button>

        </div>
      ))}
    </div>
  );
}

export default Update;
