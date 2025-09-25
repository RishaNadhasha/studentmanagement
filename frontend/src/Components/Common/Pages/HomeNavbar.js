import React from 'react'
import './Nav.css';
import { Link } from 'react-router-dom';
function HomeNavbar() {
    return (
        <div>
            <nav class="navbar navbar-expand-lg">
                <div class="container-fluid">
                    <img src="https://www.shutterstock.com/shutterstock/photos/2024099069/display_1500/stock-vector-creative-educational-logo-design-template-vector-illustration-in-flat-style-design-learning-book-2024099069.jpg" style={{ width: '100px', height: '100px' }} />
                    <a class="navbar-brand" href="#">High School</a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                            <li class="nav-item">   
                                 <Link to="/home" className='nav-link active'>Home</Link>  
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="/hist">About</a>
                            </li>
                            <li class="nav-item">
                                <Link to="/gallery" className='nav-link'>Gallery</Link>                            </li>
                            <li class="nav-item dropdown">
                                <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Sign in
                                </a>
                                <ul class="dropdown-menu">
                                    <li><Link to="/studlog" className='home-stud'>Student</Link></li>
                                    <li><Link to="/staffregister" className='home-staff'>Staff</Link></li>

                                </ul>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default HomeNavbar
