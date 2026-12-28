import { useState, useEffect } from "react";
import "./App.css";

const emptyResume = {
  name: "",
  email: "",
  phone: "",
  summary: "",
  experience: [],
  skills: [],
};

// localStorage madhun saved data ghya
function loadResume() {
  try {
    const saved = JSON.parse(localStorage.getItem("resume"));
    return { ...emptyResume, ...saved };
  } catch {
    return emptyResume;
  }
}

export default function App() {
  const [resume, setResume] = useState(loadResume);

  // Pratyek badal save kara
  useEffect(() => {
    localStorage.setItem("resume", JSON.stringify(resume));
  }, [resume]);

  // name, email, phone, summary
  const handleChange = (e) =>
    setResume({ ...resume, [e.target.name]: e.target.value });

  // experience ani skills (dynamic arrays)
  const addItem = (key, item) =>
    setResume({ ...resume, [key]: [...resume[key], { id: Date.now(), ...item }] });

  const updateItem = (key, id, field, value) =>
    setResume({
      ...resume,
      [key]: resume[key].map((x) => (x.id === id ? { ...x, [field]: value } : x)),
    });

  const removeItem = (key, id) =>
    setResume({ ...resume, [key]: resume[key].filter((x) => x.id !== id) });

  return (
    <div className="app">
      {/* Left side: form */}
      <div className="editor">
        <h2>Your details</h2>
        <input name="name" placeholder="Full name" value={resume.name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={resume.email} onChange={handleChange} />
        <input name="phone" placeholder="Phone" value={resume.phone} onChange={handleChange} />
        <textarea name="summary" rows="3" placeholder="Summary" value={resume.summary} onChange={handleChange} />

        <h2>Experience</h2>
        {resume.experience.map((exp) => (
          <div className="block" key={exp.id}>
            <input placeholder="Job title" value={exp.role}
              onChange={(e) => updateItem("experience", exp.id, "role", e.target.value)} />
            <input placeholder="Company" value={exp.company}
              onChange={(e) => updateItem("experience", exp.id, "company", e.target.value)} />
            <textarea placeholder="What did you do?" value={exp.details}
              onChange={(e) => updateItem("experience", exp.id, "details", e.target.value)} />
            <button onClick={() => removeItem("experience", exp.id)}>Remove experience</button>
          </div>
        ))}
        <button onClick={() => addItem("experience", { role: "", company: "", details: "" })}>
          Add experience
        </button>

        <h2>Skills</h2>
        {resume.skills.map((skill) => (
          <div className="block" key={skill.id}>
            <input placeholder="Skill" value={skill.title}
              onChange={(e) => updateItem("skills", skill.id, "title", e.target.value)} />
            <button onClick={() => removeItem("skills", skill.id)}>Remove skill</button>
          </div>
        ))}
        <button onClick={() => addItem("skills", { title: "" })}>Add skill</button>
        <br />
        <button onClick={() => window.print()}>Print / Save as PDF</button>
      </div>

      {/* Right side: live preview */}
      <div className="preview">
        <h1>{resume.name || "Your Name"}</h1>
        <p>{[resume.email, resume.phone].filter(Boolean).join(" | ")}</p>
        <p className="pre">{resume.summary}</p>

        {resume.experience.length > 0 && <h2>Experience</h2>}
        {resume.experience.map((exp) => (
          <div key={exp.id}>
            <strong>{exp.role}</strong>
            {exp.company && `, ${exp.company}`}
            <p className="pre">{exp.details}</p>
          </div>
        ))}

        {resume.skills.length > 0 && <h2>Skills</h2>}
        <ul>
          {resume.skills.map((s) => s.title && <li key={s.id}>{s.title}</li>)}
        </ul>
      </div>
    </div>
  );
}