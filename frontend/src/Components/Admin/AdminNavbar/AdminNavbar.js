import React from 'react';
import './AdminNavbar.css';
import { Link } from 'react-router-dom';

function AdminNavbar() {
  return (
    <div>

      <nav class="studnavbar navbar-expand-lg">
  <div class="container-fluid nav">
    <a class="navbar-brand">Admin Portal</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNavDropdown">
      <ul class="navbar-nav">
        <li class="adminnav-item">
<Link to="/adminhomepage" className='list-items' >Home</Link>
        </li>
        <li class="adminnav-item">
<Link to="/viewstud" className='list-items' >View Student Profile</Link>
        </li>
        <li class="adminnav-item">
<Link to="/adminfee" className='list-items' >Fee Structure</Link>
        </li>
        <li class="adminnav-item">
<Link to="/addstaff" className='list-items' >Staff Requests</Link>
        </li>
                <li class="adminnav-item">
<Link to="/viewstaffs" className='list-items' >View Staffs</Link>
        </li>
                <li class="adminnav-item">
<Link to="/home" className='list-items' ><button className='studlogout'>Logout</button></Link>
        </li>

      </ul>
    </div>
  </div>
</nav>
    </div>
  );
}

export default AdminNavbar;