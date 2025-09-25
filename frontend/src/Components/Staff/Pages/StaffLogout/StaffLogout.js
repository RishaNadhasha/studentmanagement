import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

function StaffLogout() {
       const id = localStorage.removeItem("staffid"); // clear localStorage
       const navigate=useNavigate();
     useEffect(() => {
         navigate('/home');               // redirect to home
  }, []);
  return (
    <div>
    
    </div>
  )
}

export default StaffLogout
