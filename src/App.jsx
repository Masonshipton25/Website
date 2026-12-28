import { Route, Routes } from "react-router-dom";

import SkillsScroll from "./components/SkillsScroll.jsx";
import DarkModeToggle from "./components/DarkModeToggle.jsx";
import Header from "./components/Header.jsx";
import NavBar from "./components/NavBar.jsx";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ResearchPage from "./pages/ResearchPage.jsx";
import ResumePage from "./pages/ResumePage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import GradesScroll from "./components/GradesScroll.jsx";

function App() {
   return (
    <>
      <SkillsScroll />
      <DarkModeToggle />
      <Header />
      <NavBar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage/>} />
          <Route path="/about" element={<AboutPage/>} />
          <Route path="/research" element={<ResearchPage/>} />
          <Route path="/resume" element={<ResumePage/>} />
          <Route path="/contact" element={<ContactPage/>} />
        </Routes>
      </main>
      <GradesScroll />
    </>
   );
}

export default App;