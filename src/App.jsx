import { HashRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";

import Header from "./Components/Header/Header";
import Main from "./Components/Mainn/Main";
import Courses from "./Components/Courses/Courses";

import HtmlCourse from "./Components/Courses/HTML/HtmlCourse";
import CssCourse from "./Components/Courses/CSS/CssCourse";
import GitHubCourse from "./Components/Courses/GitHub/GitHubCourse";
import TailwindCourse from "./Components/Courses/Tailwind/TailwindCourse";
import ReactCourse from "./Components/Courses/React/ReactCourse";
import JsCourse from "./Components/Courses/JS/JsCourse";

import HtmlDay1 from "./Components/LastCourses/HTML/HtmlDay1";
import InfoHTML1 from "./Components/LastCourses/HTML/Day1/InfoHtml1";
import InfoHTML2 from "./Components/LastCourses/HTML/Day1/InfoHtml2";
import InfoHTML3 from "./Components/LastCourses/HTML/Day1/InfoHtml3";
import InfoHTML4 from "./Components/LastCourses/HTML/Day1/InfoHtml4";

import HtmlDay2 from "./Components/LastCourses/HTML/HtmlDay2";
import Info2Html1 from "./Components/LastCourses/HTML/Day2/Info2Html1";
import Info2Html2 from "./Components/LastCourses/HTML/Day2/Info2Html2";
import Info2Html3 from "./Components/LastCourses/HTML/Day2/Info2Html3";
import Info2Html4 from "./Components/LastCourses/HTML/Day2/Info2Html4";
import HtmlDay3 from "./Components/LastCourses/HTML/HtmlDay3";
import Info3Html1 from "./Components/LastCourses/HTML/Day3/Info3Html1";
import Info3Html2 from "./Components/LastCourses/HTML/Day3/Info3Html2";
import Info3Html3 from "./Components/LastCourses/HTML/Day3/Info3Html3";
import Info3Html4 from "./Components/LastCourses/HTML/Day3/Info3Html4";
import HtmlDay4 from "./Components/LastCourses/HTML/HtmlDay4";

import DayPage from "./Components/Lesson/DayPage";
import TopicPage from "./Components/Lesson/TopicPage";
import NotFoundLesson from "./Components/Lesson/NotFoundLesson";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Header />}>
          {/* Home */}
          <Route index element={<Main />} />

          {/* Courses */}
          <Route path="courses" element={<Courses />} />
          <Route path="courses/html" element={<HtmlCourse />} />
          <Route path="courses/css" element={<CssCourse />} />
          <Route path="courses/github" element={<GitHubCourse />} />
          <Route path="courses/tailwind" element={<TailwindCourse />} />
          <Route path="courses/javascript" element={<JsCourse />} />
          <Route path="courses/react" element={<ReactCourse />} />

          {/* Օրեր (մաքուր հղումներ) */}
          <Route path="courses/html/day/1" element={<HtmlDay1 />} />
          <Route path="courses/html/day/2" element={<HtmlDay2 />} />
          <Route path="courses/html/day/3" element={<HtmlDay3 />} />
          <Route path="courses/html/day/4" element={<HtmlDay4 />} />
          {/* Մնացած օրերը և թեմաները՝ src/data/lessons.js-ից */}
          <Route path="courses/:course/day/:day" element={<DayPage />} />
          <Route path="courses/:course/day/:day/topic/:topic" element={<TopicPage />} />

          {/* HTML - LastCourses (հին հղումներ, Օր 1–3 թեմաները) */}
          <Route path="/src/Components/LastCourses/HTML/HtmlDay1.jsx" element={<HtmlDay1 />} />
          <Route path="/src/Components/LastCourses/HTML/Day1/InfoHtml1.jsx" element={<InfoHTML1 />} />
          <Route path="/src/Components/LastCourses/HTML/Day1/InfoHtml2.jsx" element={<InfoHTML2 />} />
          <Route path="/src/Components/LastCourses/HTML/Day1/InfoHtml3.jsx" element={<InfoHTML3 />} />
          <Route path="/src/Components/LastCourses/HTML/Day1/InfoHtml4.jsx" element={<InfoHTML4 />} />

          <Route path="/src/Components/LastCourses/HTML/HtmlDay2.jsx" element={<HtmlDay2 />} />
          <Route path="/src/Components/LastCourses/HTML/Day2/Info2Html1.jsx" element={<Info2Html1 />} />
          <Route path="/src/Components/LastCourses/HTML/Day2/Info2Html2.jsx" element={<Info2Html2 />} />
          <Route path="/src/Components/LastCourses/HTML/Day2/Info2Html3.jsx" element={<Info2Html3 />} />
          <Route path="/src/Components/LastCourses/HTML/Day2/Info2Html4.jsx" element={<Info2Html4 />} />

          <Route path="/src/Components/LastCourses/HTML/HtmlDay3.jsx" element={<HtmlDay3 />} />
          <Route path="/src/Components/LastCourses/HTML/Day3/Info3Html1.jsx" element={<Info3Html1 />} />
          <Route path="/src/Components/LastCourses/HTML/Day3/Info3Html2.jsx" element={<Info3Html2 />} />
          <Route path="/src/Components/LastCourses/HTML/Day3/Info3Html3.jsx" element={<Info3Html3 />} />
          <Route path="/src/Components/LastCourses/HTML/Day3/Info3Html4.jsx" element={<Info3Html4 />} />


          <Route path="*" element={<NotFoundLesson />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
