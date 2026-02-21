import ChatBox from "./components/ChatBox";
import "./App.css";

function App() {
  const handleDownload = () => {
    // Backend endpoint call for resume download
    window.open("http://127.0.0.1:8000/download_resume", "_blank");
  };

  return (
    <div className="container">
      {/* Header Section */}
      <header className="header">
        <h1>Durgesh Dahayat</h1>
        <p><strong>Backend Developer | Java & Spring Boot Enthusiast</strong></p>
        <p>
          Mo.7067403716 | Email:{" "}
          <a href="mailto:durgehdahayat1@gmail.com">
            durgehdahayat1@gmail.com
          </a>{" "}
          |{" "}
          <a
            href="https://www.linkedin.com/in/durgesh-dahayat-b527a7267/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </p>

        {/* ✅ Download Resume Button */}
        <button 
          onClick={handleDownload} 
          className="download-btn"
        >
          Download Resume
        </button>
      </header>

      {/* Objective */}
      <section className="card">
        <h2>Objective</h2>
        <p>
          Constantly seeking to engage my knowledge to learn something useful and keep challenging myself to be a better performer in accordance with the company’s requirements. Good and quick learner, team player, flexible with different technologies.
        </p>
      </section>

      {/* Technical Skills */}
      <section className="card">
        <h2>Technical Skills</h2>
        <ul>
          <li>Java, SQL, DSA, OOPS, DBMS</li>
          <li>Advanced Java (JDBC, Servlet, JSP, Hibernate, Collections, Multithreading, Exception Handling)</li>
          <li>Spring Boot (MVC cycle – DTO, Entity, Controller, Service, Repository; REST APIs; Thymeleaf)</li>
          <li>HTML, CSS, JavaScript, Bootstrap</li>
          <li>Git, GitHub</li>
          <li>VS Code, Spring Tool Suite</li>
        </ul>
      </section>

      {/* Internships */}
      <section className="card">
        <h2>Internships</h2>
        <ul>
          <li>
            <strong>ShareBite (AI & Data Analytics Intern)</strong> | Apr 2025 - May 2025  
            Learned AI & data analytics fundamentals, focused on sustainability and green technologies.
          </li>
          <li>
            <strong>TechnoHacks Solutions Pvt. Ltd (Java Development Intern)</strong> | Sep 2025  
            Worked on advanced Java concepts (Servlets, JSP, JDBC). Gained practical experience in debugging, API integration, and database connectivity.
          </li>
        </ul>
      </section>

      {/* Projects */}
      <section className="card">
        <h2>Projects</h2>
        <p>
          <strong>Student Result Management System</strong> – Developed using Spring Boot MVC cycle with Thymeleaf templates, Maven, and MySQL. Incorporated Advanced Java concepts for robust backend functionality.
        </p>
      </section>

      {/* Education */}
      <section className="card">
        <h2>Education</h2>
        <ul>
          <li>Shri Ram Institute of Technology – B.Tech CSE (2022-2026), CGPA: 7.54</li>
          <li>School For Excellence – 10th: 87%, 12th: 71% (2018-2022)</li>
        </ul>
      </section>

      {/* Achievements */}
      <section className="card">
        <h2>Achievements</h2>
        <ul>
          <li>Certified in Programming in Java – NPTEL, IIT Kharagpur (Elite + Silver, Score: 85%)</li>
          <li>Completed 3-day Java Bootcamp by LetsUpgrade EdTech Pvt. Ltd. (Aug 2025)</li>
          <li>Certified in Core Java Programming – Infosys Springboard (July 2025)</li>
        </ul>
      </section>

      {/* ChatBox */}
      <div className="chat-container">
        <ChatBox />
      </div>
    </div>
  );
}

export default App;