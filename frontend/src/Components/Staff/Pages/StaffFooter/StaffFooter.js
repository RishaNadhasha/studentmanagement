import React from 'react'
import './StaffFooter.css';
import { Link } from 'react-router-dom';
function StaffFooter() {
  return (
        <footer className="foot">
            <div className="foot-section">
                     <a className="studlink" href="#">About us</a>
                <ul className='studlink-list'>
                    <li>Quality education with care.</li>
                    <li> Focus on academics and values.</li>
                    <li>Building bright futures.</li></ul>

            </div>

                            <div className="foot-section">
                                <a className="studlink" href="#">Quick Links</a>
                                <ul className="studlink-list">
                                    <li><Link to="/uploadmarks" className='quick'> Upload Marks</Link></li>
                                    <li><Link to="/studreg" className='quick'>  Add Students</Link></li>       
                                    <li><Link to="/profile" className='quick'>  Your Profile</Link></li>                                </ul>
                            </div>
                
                 <div className="foot-section">
                <a className="studlink" href="#">Contact Us</a>
                <p className="contact">+91 9384967278</p>
                        <p className="contact">Email:highschool@gmail.com</p>
            </div>

            <div className="foot-section">
                <a className="studlink" href="#">Reach Us</a>
                           <p className="contact">The Medburn Centre, 136 Chalton St,<br/>
             London NW1 1RX, United Kingdom</p>
            </div>

      </footer>
  )
}

export default StaffFooter
