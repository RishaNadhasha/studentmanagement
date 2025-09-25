import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

function StudLogout() {
       const id = localStorage.removeItem("id"); // clear localStorage
       const navigate=useNavigate();
     useEffect(() => {
         navigate('/home');               // redirect to home
  }, []);
  return (
    <div>
    
    </div>
  )
}

export default StudLogout
