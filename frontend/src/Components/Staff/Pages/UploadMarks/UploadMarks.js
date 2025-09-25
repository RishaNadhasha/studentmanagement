import axios from 'axios';
import React, { useEffect, useState } from 'react'
import './UploadMarks.css'
import { Link } from 'react-router-dom';


function UploadMarks() {
  const [hi, setHi] = useState([])

  
  useEffect(() => {
    axios.get('http://localhost:3002/viewuser')
      .then((result) => {
        console.log(result);
        setHi(result.data.data);
      })

      .catch((error) => {
        console.log(error);
      })
  },[])

  return (
    <div>
      {
        hi.map((e) => 
           (
            <div key={e._id}>
              <br/>
              <img src={`http://localhost:3002/imgupload/${e.image?.filename}`} style={{ width: '150px', height: '150px' }} /><br />
              {e.name}<br />
              {e.email}<br />
              {e.class}<br/>
              {e.studid}<br/>
              {e.phone}<br />
             <Link to={`/addmarks/${e._id}`} > <button type="button" className='addmarks'>Add Marks</button></Link>
              <br/>
<br/>

            </div>
          )
        )
      }
    </div>

  )
}


export default UploadMarks
