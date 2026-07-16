import React from "react";
import { Routes, Route, useMatch } from "react-router-dom";
import CourseList from "./page/students/CourseList";
import Home from "./page/students/Home";
import CourseDetails from "./page/students/CourseDetails";
import FAQ from "./page/students/FAQ";
import MyEnrollment from "./page/students/MyEnrollment";
import Player from "./page/students/Player";
import Loading from "./components/students/Loading";
import Educator from "./page/educator/Educator";
import Dashboard from "./page/educator/Dashboard";
import AddCourse from "./page/educator/AddCourse";
import MyCourses from "./page/educator/MyCourses";
import StudentEnrolled from "./page/educator/StudentEnrolled";
import Navbar from "./components/students/Navbar";
import MouseGlow from "./components/students/MouseGlow";

const App = () => {
  const isEducatorRoute = useMatch("/educator/*");

  return (
    <div className="min-h-screen bg-white text-default">
       <MouseGlow />
      {!isEducatorRoute && <Navbar />}

      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route path="/course-list" element={<CourseList />} />
        <Route path="/course-list/:input" element={<CourseList />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/myenrollment" element={<MyEnrollment />} />
        <Route path="/player/:courseID" element={<Player />} />
        <Route path="/loading/:path" element={<Loading />} />

        {/* index, not path="educator" — the old nesting resolved to
            /educator/educator and left /educator itself blank. */}
        <Route path="/educator" element={<Educator />}>
          <Route index element={<Dashboard />} />
          <Route path="add-course" element={<AddCourse />} />
          <Route path="my-courses" element={<MyCourses />} />
          <Route path="student-enrolled" element={<StudentEnrolled />} />
        </Route>

        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </div>
  );
};

export default App;