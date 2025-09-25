import React from 'react';
import '../HomeCards/School.css';

function SchoolCards() {
  return (
    <div>
      <br/>
         <h2>More Specialities:</h2>
    <div className="container">
      <div className="cardschool">
        <img
          src="https://c8.alamy.com/comp/2D8WC7P/several-students-of-secondary-school-and-teacher-making-chemical-experiment-2D8WC7P.jpg"
          className="card-img-top"
          alt="Lab"
        />
        <div className="card-body">
          <p className="card-text">
  A <b> laboratory </b>is a facility designed for scientific or technological research, experiments, and measurements, providing controlled conditions for these activities. They are found in various settings like schools, universities, research institutions, and healthcare facilities.          </p>
        </div>
      </div>

      <div className="cardschool">
        <img
          src="https://theindianschool.in/uploads/posts/L-16972705246418-the-library.jpg"
          className="card-img-top"
          alt="Library"
        />
        <div className="card-body">
          <p className="card-text">
A <b>library</b> is a place, often a building or room, that houses a collection of books and other resources like media, and is organized for use by its members or the general public. Libraries can be public, academic, or specialized, and they offer various services like book borrowing, research assistance, and access to digital materials.          </p>
        </div>
      </div>

      <div className="cardschool">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFmsKqLnl-pbnHhEPTk0oJhTzOTYcBAyo9lg&s"
          className="card-img-top"
          alt="Smart Classroom"
        />
        <div className="card-body">
          <p className="card-text">
A <b>Smart classroom </b>is a digitally enhanced learning space that uses technology to make lessons more engaging and interactive for students. These classrooms typically include features like interactive whiteboards, digital projectors, multimedia content, and internet access.          </p>
        </div>
      </div>
    </div>
    <br/>
    <br/>
    </div>
  )
}

export default SchoolCards