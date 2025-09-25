import React from 'react';
import './AdminFooter.css';
import { Link } from 'react-router-dom';

function AdminFooter() {
  return (
    <footer className="homefoot">
<div className="homefooter-section">
        <a className="links" href="#">Follow us on</a>
        <ul className="link-lists">
          <li> <a href="https://www.facebook.com/"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg6sn2-ZXaBmSufy25_IekrmY5SkkSoCaKyg&s" style={{width:'30px',height:'30px'}}/></a>Facebook</li>
          <li>    <a href="https://www.instagram.com/accounts/login/?hl=en"><img src="https://w7.pngwing.com/pngs/877/705/png-transparent-instagram-photo-picture-social-brands-and-logos-icon.png"
                                style={{width:'30px',height:'30px'}}/></a>Instagram</li>
          <li><a href="https://x.com/login?"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHgNb85DxJ-a_qySTXWIVFpwFlUnR9R54qqQ&s"
                                  style={{width:'30px',height:'30px'}}/></a>X</li>
        </ul>
      </div>

      <div className="homefooter-section">
        <a className="links" href="#">Locations</a>
        <ul className="link-lists">
          <li>UAE</li>
          <li> Qatar</li>
          <li>Saudi Arabia</li>
        </ul>
      </div>

      <div className="homefooter-section">
        <a className="links" href="#">Contact Us</a>
        <p className="contact">+91 9384967278</p>
        <p className="contact">Email:highschool@gmail.com</p>
        
      </div>

      <div className="homefooter-section">
        <a className="links" href="#">Reach Us</a>
           <p className="contact">The Medburn Centre, 136 Chalton St,<br/>
             London NW1 1RX, United Kingdom</p>
      </div>
    </footer>
  );
}

export default AdminFooter;
