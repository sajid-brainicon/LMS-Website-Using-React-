import React from 'react';
import { BrowserRouter, Routes, Route, useMatch } from 'react-router-dom';
import CourseList from './page/students/CourseList';
import Home from './page/students/Home';
import CourseDetails from './page/students/CourseDetails';
import MyEnrollment from './page/students/MyEnrollment';
import Player from './page/students/Player';
import Loading from './components/students/Loading';
import Educator from './page/educator/Educator';
import Dashboard from './page/educator/Dashboard';
import AddCourse from './page/educator/AddCourse';
import myCourses from './page/educator/MyCourses';
import StudentEnrolled from './page/educator/StudentEnrolled';
import Navbar from './components/students/Navbar';


const App = () => {

 const isEducatorRoute = useMatch('/educator/*')

  return (
    <div className= 'text-default min-h-screen bg-white'>
      {!isEducatorRoute && <Navbar />}
     
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course-list" element={<CourseList />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/myenrollment" element={<MyEnrollment />} />
        <Route path="/player/:courseID" element={<Player />} />
        <Route path="/loading/path" element={<Loading />} />
        <Route path="/educator" element={<Educator />} >
          <Route path="educator" element={<Dashboard />} />
          <Route path="add-course" element={<AddCourse />} />
          <Route path="my-courses" element={<myCourses />} />
          <Route path="student-enrolled" element={<StudentEnrolled />} />
        </Route>


        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </div>
  );
};

export default App;