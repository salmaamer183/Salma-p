import React, { useEffect, useRef, useState } from "react";
import "./Portfolio.css";
import avatar from "../assets/avatar.png"; // مسار الصورة كما هو

const skills = ["HTML", "CSS", "JavaScript", "React", "Figma", "VS Code"];
const projects = [
  {
    name: "UTAS-CLINIC",
    description:
      "This was my graduation project, designed with the goal of enhancing the university experience. The idea focused on improving various aspects of campus life, making processes more efficient and accessible for students and staff alike. Through this project, I applied my skills in web development, problem-solving, and design to create a practical and user-friendly solution.",
    link: "https://utas-clinic-app-c.onrender.com",
  },
  {
    name: "AgriMarketplace",
    description:
      "AgriMarketplace is a project focused on agriculture in Dhofar, designed as an online marketplace for selling farm products. The platform connects local farmers with customers, aiming to simplify the buying and selling process while supporting the regional agricultural community.",
    link: "https://agrimarketplace-cukj.onrender.com",
  },
];

const Portfolio = () => {
  const infoRef = useRef(null);
  const skillsRef = useRef(null);
  const projectsRef = useRef(null);
  const [visibleSections, setVisibleSections] = useState({
    info: false,
    skills: false,
    projects: false,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === infoRef.current)
              setVisibleSections((prev) => ({ ...prev, info: true }));
            if (entry.target === skillsRef.current)
              setVisibleSections((prev) => ({ ...prev, skills: true }));
            if (entry.target === projectsRef.current)
              setVisibleSections((prev) => ({ ...prev, projects: true }));
          }
        });
      },
      { threshold: 0.3 },
    );

    [infoRef.current, skillsRef.current, projectsRef.current].forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about">
      <div className="container">
        {/* Right Image */}
        <div
          className={`profile-image ${visibleSections.info ? "animate-fade" : ""}`}
        >
          <img src={avatar} alt="avatar" />
        </div>

        {/* Left Info Box */}
        <div
          ref={infoRef}
          className={`info-box ${visibleSections.info ? "animate-left" : ""}`}
        >
          <h1>Hello, I’m Salma</h1>
          <p>
            I am a software engineer passionate about turning ideas into
            functional websites and applications. I specialize in designing,
            debugging, and optimizing to ensure a seamless user experience.
          </p>
          <p>
            With hands-on experience in web and mobile app development, I aim to
            bring your vision to life in a beautiful and tangible way. I love
            exploring new technologies, learning from challenges, and
            continuously improving my craft.
          </p>

          <h3>Skills & Tools</h3>
          <div
            ref={skillsRef}
            className={`skills ${visibleSections.skills ? "animate-bottom" : ""}`}
          >
            {skills.map((skill, index) => (
              <span key={skill} className="skill" style={{ "--i": index }}>
                {skill}
              </span>
            ))}
          </div>

          <h3>Projects</h3>
          <div
            ref={projectsRef}
            className={`projects ${visibleSections.projects ? "animate-right" : ""}`}
          >
            {projects.map((project) => (
              <div key={project.name} className="project">
                <strong>{project.name}</strong> - <p>{project.description}</p>
                <a href={project.link} target="_blank" rel="noreferrer">
                  View Project
                </a>
              </div>
            ))}
          </div>

          <div className="contact">
            <a href="mailto:sa2012891@gmail.com" className="contact-btn">
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/salma-alamri-2841b8380/"
              target="_blank"
              rel="noreferrer"
              className="contact-btn"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/salmaamer183"
              target="_blank"
              rel="noreferrer"
              className="contact-btn"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
