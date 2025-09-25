import axios from 'axios';
import React, { useEffect, useState } from 'react'


function ViewStaffs() {
  const [hi, setHi] = useState([])

  useEffect(() => {
    axios.post('http://localhost:3002/approved')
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
              <img src={`http://localhost:3002/imgupload/${e.image.filename}`} style={{ width: '150px', height: '150px' }} /><br />
              {e.username}<br />
              {e.staffid}<br/>
              {e.subject}<br/>
              {e.email}<br />
              {e.phone}<br />
              

            </div>
          )
        )
      }
    </div>

  )
}


export default ViewStaffs
