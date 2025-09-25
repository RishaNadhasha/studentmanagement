import React from 'react';
import './StudNav.css';
import { Link } from 'react-router-dom';

function StudNav() {
  return (
    <div>

      <nav class="studnavbar navbar-expand-lg">
  <div class="container-fluid nav">
    <a class="navbar-brand" href="#">Student Portal</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNavDropdown">
      <ul class="navbar-nav">
        <li class="studnav-item">
<Link to="/stud" className='list-items' >Home</Link>
        </li>
        <li class="studnav-item">
<Link to="/academic" className='list-items' >Academic Marks</Link>
        </li>
        <li class="studnav-item">
<Link to="/fee" className='list-items' >Feedetails</Link>
        </li>
        <li class="studnav-item">
<Link to="/studlogout" className='list-items' ><button className='studlogout'>Logout</button></Link>
        </li>

      </ul>
    </div>
  </div>
</nav>
    </div>
  );
}

export default StudNav;