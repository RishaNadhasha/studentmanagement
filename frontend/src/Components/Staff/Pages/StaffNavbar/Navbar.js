import React from 'react';
import './StaffNav.css'
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div>
      <nav class="studnavbar navbar-expand-lg">
  <div class="container-fluid nav">
    <a class="navbar-brand" href="#">Staff Portal</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="staffnav-item">
              <Link className="stafflist-items" to="/staff">Home</Link>
            </li>
            <li className="staffnav-item">
              <Link className="stafflist-items" to="/uploadmarks">Upload Marks</Link>
            </li>
            <li className="staffnav-item">
              <Link className="stafflist-items" to="/studreg">Add Students</Link>
            </li>
            <li className="staffnav-item">
              <Link className="stafflist-items" to="/studreg">View Students</Link>
            </li>
            <li className="staffnav-item">
              <Link className="stafflist-items" to="/profile">Your Profile</Link>
            </li>
            <li className="staffnav-item">
              <Link className="stafflist-items" to="/stafflogout"><button className='studlogout'>Logout</button></Link>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  )
}

export default Navbar;
