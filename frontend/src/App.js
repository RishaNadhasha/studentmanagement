import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';


import HomePage from './Components/Common/Pages/HomePage';
import History from './Components/Common/Pages/History';
import HomeNavbar from './Components/Common/Pages/HomeNavbar';
import HomeFooter from './Components/Common/Pages/Footer/HomeFooter';
import SchoolCards from './Components/Common/Pages/HomeCards/SchoolCards';
import StudNav from './Components/Student/Navbar/StudNav';
import StudentHome from './Components/Student/StudHome/StudentHome';
import StudFooter from './Components/Student/Footer/StudFooter';
import Academic from './Components/Student/Academic Marks/Academic';
import Feedetails from './Components/Student/Fee Details/Feedetails';


// Staff Components
import StaffLogin from './Components/Staff/Pages/StaffLogin/StaffLogin';
import StaffRegister from './Components/Staff/Pages/StaffRegister/StaffRegister';
import StaffHomePage from './Components/Staff/Pages/StaffHome/StaffHomePage';
import StaffFooter from './Components/Staff/Pages/StaffFooter/StaffFooter';
import UploadMarks from './Components/Staff/Pages/UploadMarks/UploadMarks';
import Navbar from './Components/Staff/Pages/StaffNavbar/Navbar';
import AddMarks from './Components/Staff/Pages/UploadMarks/AddMarks';
// import History from './Components/Staff/Pages/StaffFooter/History';


// Admin Components
import AdminLogin from './Components/Admin/AdminLogin/AdminLogin';
import AdminNavbar from './Components/Admin/AdminNavbar/AdminNavbar';
import AdminHomePage from './Components/Admin/AdminHomePage/AdminHomePage';
import ViewStudent from './Components/Admin/ViewStudentProfile/ViewStudent';
import AddStaff from './Components/Admin/AddStaff/AddStaff';
import Gallery from './Components/Common/Pages/Gallery';
import StudentRegister from './Components/Student/Registration/StudentRegister';
import StudentLogin from './Components/Student/Login/StudentLogin';
import Fee from './Components/Admin/Fee/Fee';
import AdminFooter from './Components/Admin/AdminFooter/AdminFooter';
import ViewStaffs from './Components/Admin/AddStaff/ViewStaffs';
import StudLogout from './Components/Student/StudentLogout/StudLogout';
import Profile from './Components/Staff/Pages/YourProfile/Profile';
import StaffLogout from './Components/Staff/Pages/StaffLogout/StaffLogout';

function App() {
  return (  
    <BrowserRouter>
    <div>
      <Routes>

     {/* Student Routes */}
        <Route path="/home" element={[<HomeNavbar/>,<HomePage/>,<History/>,<SchoolCards/>,<HomeFooter/>]}/>
        <Route path="/hist" element={[<HomeNavbar/>,<History/>]}/>
        <Route path="/studregister" element={<StudentRegister/>}/>
        <Route path="/stud" element={[<StudNav/>,<StudentHome/>,<StudFooter/>]}/>
        <Route path="/studlog" element={<StudentLogin/>}/>
        <Route path="/academic" element={[<StudNav/>,<Academic/>]}/>
        <Route path="/fee" element={[<StudNav/>,<Feedetails/>]}/>        
        <Route path="/gallery" element={[<HomeNavbar/>,<Gallery/>]}/>        
        <Route path="/studlogout" element={<StudLogout/>}/>        

      {/* Staff Routes */}
          <Route path="/stafflogin" element={<StaffLogin />} />
          <Route path="/staffregister" element={<StaffRegister />} />
          <Route path="/staffhomepage" element={<StaffHomePage />} />
          <Route path="/staffooter" element={<StaffFooter />} />
          <Route path="/studreg" element={[<Navbar />,<StudentRegister/>]} />
          <Route path="/view" element={[<Navbar />,<ViewStudent/>]} />
          <Route path="/uploadmarks" element={[<Navbar />, <UploadMarks />]} />
          <Route path="/addmarks/:id" element={[<Navbar />, <AddMarks />]} />
          <Route path="/hist" element={<History />} />
          <Route path="/studview" element={[<Navbar />, <ViewStudent />]} />
          <Route path="/stafflogout" element={<StaffLogout />} />
          <Route path="/profile" element={[<Navbar/>,<Profile />]} />
          <Route path="/staff" element={[<Navbar />, <StaffHomePage />, <StaffFooter />]} />


          {/* Admin Routes */}
          <Route path="/adminlogin" element={<AdminLogin />} />
          <Route path="/adminnavbar" element={<AdminNavbar />} />
          <Route path="/adminhome" element={<AdminHomePage />} />
          <Route path="/adminfoot" element={<AdminFooter />} />
          <Route path="/adminfee" element={<Fee />} />
          <Route path="/viewstaffs" element={[<AdminNavbar/>,<ViewStaffs />]} />
          <Route path="/viewstud" element={[<AdminNavbar />, <ViewStudent />]} />
          <Route path="/addstaff" element={[<AdminNavbar />, <AddStaff />]} />
           <Route path="/adminhomepage" element={[<AdminNavbar />, <AdminHomePage />,<AdminFooter/>]} />

      </Routes>
    </div>
    </BrowserRouter>
  );

}
export default App;





