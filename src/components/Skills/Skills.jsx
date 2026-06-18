import "./Skills.css";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaJava,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaGitlab,
} from "react-icons/fa";

import {
  SiGo,
  SiMysql,
  SiTypescript,
  SiSwift,
  SiZig,
} from "react-icons/si";

function Skills() {
 const knownSkills = [
  { name: "HTML", icon: <FaHtml5 /> },
  { name: "CSS", icon: <FaCss3Alt /> },
  { name: "JavaScript", icon: <FaJs /> },
  { name: "Java", icon: <FaJava /> },
  { name: "Golang", icon: <SiGo /> },
  { name: "React", icon: <FaReact /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "Git", icon: <FaGitAlt /> },
  { name: "GitHub", icon: <FaGithub /> },
  { name: "GitLab", icon: <FaGitlab /> },
];

  const learningSkills = [
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "Swift", icon: <SiSwift /> },
  { name: "Zig", icon: <SiZig /> },
];

  return (
    <section className="skills" id="skills">
      <h2>Skills I Know</h2>

      <div className="skills-grid">
        {knownSkills.map((skill) => (
  <div className="skill-card" key={skill.name}>
    <div className="skill-icon">
      {skill.icon}
    </div>

    <span>{skill.name}</span>
  </div>
))}
      </div>

      <h2 style={{ marginTop: "5rem" }}>
        Skills Currently Learning
      </h2>

      <div className="skills-grid">
        {learningSkills.map((skill) => (
  <div className="skill-card" key={skill.name}>
    <div className="skill-icon">
      {skill.icon}
    </div>

    <span>{skill.name}</span>
  </div>
))}
      </div>
    </section>
  );
}

export default Skills;