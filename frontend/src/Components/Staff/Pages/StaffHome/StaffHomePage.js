import React, { useEffect, useState } from 'react'
import './StaffHomePage.css';
import axios from 'axios';
function StaffHomePage() {
  const[hi,setHi]=useState([])
  const id=localStorage.getItem("staffid");
  console.log(id);

  useEffect(()=>{
  axios.post(`http://localhost:3002/findbyid/${id}`)
  .then((result)=>{
    console.log(result);
    setHi(result.data.data);
  })
  .catch((error)=>{
    console.log(error);
  });
  },[])
  
  return (
    <div>
      <table class="TAble">
        <tr class="right">
          <td>
          <p>A good teacher can inspire hope, ignite the imagination, and instill a love of learning. — Brad Henry<br/>

         Teachers affect eternity; no one can tell where their influence stops. — Henry Brooks Adams<br/>

        The best teachers are those who show you where to look but don’t tell you what to see. — Alexandra K.Trenfor<br/>

        Teaching is the one profession that creates all other professions. - Unknown<br/>

        It takes a big heart to help shape little minds. - Unknown</p>
        </td>
<td class="image"> 
  <img src="https://matheasetutoring.com/wp-content/uploads/2022/02/Mathease-Tutoring-Henderson-NV-89012-Math-Teaching-Las-Vegas-108-min-768x512.jpg"></img>

</td>
</tr>
      </table>
      <br/>

     
    </div>
  )
}

export default StaffHomePage
