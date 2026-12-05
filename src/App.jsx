import { useEffect, useState } from "react";
import weatherShot from "./Weather Dashboard.png";
import shoppingShot from "./Shopping list.png";
import loginShot from "./Login.png";
import eventShot from "./Event management.png";
import "./App.css";
import developerImage from "./Cheerful Developer Coding Workspace.png";
import profileImage from "./DP.png";
import thankYouImage from "./ThankYou.png";
import cvFile from "./Maitri_Resume_updated.pdf";

const PAGES = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const SKILLS = [
  ["React.js", "Component-based, responsive interfaces."],
  ["HTML / CSS / JS", "The foundation of every project."],
  ["Node.js / Express.js", "APIs and server logic."],
  ["MongoDB / MySQL", "Document and relational data."],
  ["UI Design", "Layouts and prototypes in Figma."],
  ["Git & GitHub", "Version control and collaboration."],
];

const PROJECTS = [
  {
    title: "Weather Dashboard",
    image: weatherShot,
    tags: ["API"],
    text: "A responsive app that fetches live weather data for 200,000+ cities, with dynamic UI updates and clear error handling.",
    stack: ["HTML", "CSS", "JavaScript", "OpenWeatherMap API"],
  },
  {
    title: "Shopping List Application",
    image: shoppingShot,
    tags: ["React", "Node"],
    text: "A full stack list manager with real-time state, item categories, and a layout that works on any device.",
    stack: ["React.js", "Node.js", "JavaScript", "MongoDB"],
  },
  {
    title: "User Authentication System",
    image: loginShot,
    tags: ["React", "Node"],
    text: "Secure registration and login on the MERN stack, with JWT sessions and bcrypt password hashing.",
    stack: ["MERN", "JWT", "Bcrypt"],
  },
  {
    title: "Event Management System",
    image: eventShot,
    tags: ["React", "Firebase"],
    text: "Plan events and handle registrations with real-time data sync, secure sign-in, and a responsive interface.",
    stack: ["React.js", "Firebase", "JavaScript"],
  },
];

const FILTERS = [
  ["all", "All"],
  ["React", "React"],
  ["Node", "Node.js"],
  ["Firebase", "Firebase"],
  ["API", "API"],
];

const TIMELINE = [
  ["2023 – 2027", "B.E. in Computer Engineering", "Gujarat Technological University. 4th year, CGPA 7.98 / 10."],
  ["2021 – 2023", "GSEB 12th, Science", "A Success School, Jetpur. 70.77%."],
  ["2019 – 2021", "GSEB 10th", "Shree Sarasvati Vidya Mandir, Bhutvad (Dhoraji). 87.66%."],
];

const EMAIL = "maitridhamecha@gmail.com";

function useHashPage() {
  const read = () => {
    const h = window.location.hash.slice(1);
    return PAGES.some((p) => p.id === h) ? h : "home";
  };
  const [page, setPage] = useState(read);
  useEffect(() => {
    const onChange = () => {
      setPage(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return page;
}

function Home() {
  return (
    <div className="wrap">
      <div className="hero">
        <div>
          <h1>
            Hi, I’m Maitri. <br></br>I build <mark>Full stack</mark> web apps.
          </h1>
          <p className="lead">
            Final-year Computer Engineering student in Rajkot who builds complete apps with the
            MERN stack, from the login screen to the database.
          </p>
          <div className="row">
            <a className="btn" href="#projects">See my projects</a>
            <a className="btn ghost" href="#contact">Get in touch</a>
            <a className="btn ghost" href={cvFile} download target="_blank" rel="noopener noreferrer">Download CV</a>
          </div>
        </div>
        <div className="win" aria-hidden="true">
          <div className="bar"><i /><i /><i /><span>maitri.dev</span></div>
          <div className="body">
            <pre>
              <span className="k">const</span> maitri = {"{"}
              {"\n  role: "}<span className="s">"Full Stack Developer"</span>,
              {"\n  stack: ["}<span className="s">"React"</span>, <span className="s">"Node"</span>,
              {"\n          "}<span className="s">"MongoDB"</span>, <span className="s">"Firebase"</span>],
              {"\n  studying: "}<span className="s">"B.E. Computer Eng"</span>,
              {"\n  cgpa: "}<span className="s">7.98</span>,
              {"\n  openTo: "}<span className="s">"internships, junior roles"</span>
              {"\n};"}
            </pre>
          </div>
        </div>
      </div>
      <div className="facts">
        <div><b>4</b><small>Full Stack and Front-end Projects</small></div>
        <div><b>7.98 / 10</b><small>Current CGPA, B.E. 2023–2027</small></div>
        <div><b>IIT Bombay, SpokenTutorial</b><small>Summer Internship, Python for ML and R</small></div>
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="wrap">
      <div className="two">
        <img
          className="photo"
          src={developerImage}
          alt="Illustration of a developer working at a computer"
        />
        <div>
          <h2 className="t">About me</h2>
          <p>
            I’m a motivated Computer Engineering student with a strong interest in full stack web
            development. I’ve built end-to-end web apps with the MERN stack through academic
            projects and builds I started on my own.
          </p>
          <p>
            I want to contribute my technical skills to a professional team, learn quickly, and
            grow as a software engineer. My core subjects include Data Structures, DBMS, Operating
            Systems and Web Technologies.
          </p>
          <p>I am adaptable, eager to learn, and comfortable working in diverse environments with strong
            multilingual communication skills.</p>
        </div>
      </div>
      <div className="skills">
        {SKILLS.map(([name, text]) => (
          <div className="card" key={name}>
            <h3>{name}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <p className="sub" style={{ marginTop: 28 }}>
        Also comfortable with MS Word, Postman, and working with AI tools.
      </p>
    </div>
  );
}

function Projects() {
  const [filter, setFilter] = useState("all");
  const shown = PROJECTS.filter((p) => filter === "all" || p.tags.includes(filter));
  return (
    <div className="wrap">
      <h2 className="t">Projects</h2>
      <p className="sub">Four apps, from a single-page dashboard to full MERN builds. Filter by technology.</p>
      <div className="filters" role="group" aria-label="Filter projects">
        {FILTERS.map(([value, label]) => (
          <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>
            {label}
          </button>
        ))}
      </div>
      <div className="grid">
        {shown.map((p) => (
          <article className="card" key={p.title}>
            <div className="project-preview" aria-label={`${p.title} screenshot placeholder`}>
              <img src={p.image} alt={`${p.title} screenshot`} />
            </div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <div className="chips">
              {p.stack.map((s) => (
                <span className="chip" key={s}>{s}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function Education() {
  return (
    <div className="wrap">
      <div className="two even">
        <div>
          <h2 className="t">Education</h2>
          <p className="sub">Where I’ve studied.</p>
          <div className="tl">
            {TIMELINE.map(([time, title, text]) => (
              <article key={title}>
                <time>{time}</time>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
        <div>
          <h2 className="t">Experience</h2>
          <p className="sub">Learning outside the classroom.</p>
          <div className="card">
            <h3>Summer Internship</h3>
            <p>SpokenTutorial, Edupyramids, SINE, IIT Bombay. Worked with Python for machine learning and R.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const update = (key) => (e) => setForm((current) => ({ ...current, [key]: e.target.value }));
  const send = async (event) => {
    event.preventDefault();
    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
    if (!endpoint) {
      setStatus({
        type: "error",
        message: `The contact form is not configured yet. Please email ${EMAIL} directly.`,
      });
      return;
    }

    setIsSending(true);
    setStatus({ type: "", message: "" });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
      if (!response.ok) {
        throw new Error(`Formspree returned ${response.status}`);
      }
      setForm({ name: "", email: "", message: "" });
      setStatus({ type: "success", message: "Thank you! Your message has been sent." });
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus({
        type: "error",
        message: `Your message could not be sent. Please try again or email ${EMAIL} directly.`,
      });
    } finally {
      setIsSending(false);
    }
  };
  return (
    <div className="wrap">
      <div className="two even">
        <div>
          <h2 className="t">Let’s work together</h2>
          <p className="sub">Looking for an intern or junior developer? Send a message.</p>
          <form className="cform" onSubmit={send}>
            <label>Your name
              <input name="name" value={form.name} onChange={update("name")} autoComplete="name" required />
            </label>
            <label>Your email
              <input name="email" type="email" value={form.email} onChange={update("email")} autoComplete="email" required />
            </label>
            <label>Message
              <textarea name="message" rows={5} value={form.message} onChange={update("message")} required />
            </label>
            {status.message && (
              <p className={`form-status ${status.type}`} role={status.type === "error" ? "alert" : "status"}>
                {status.message}
              </p>
            )}
            <button className="btn" type="submit" disabled={isSending}>
              {isSending ? "Sending..." : "Send message"}
            </button>
          </form>
          
          <div>
            <img className="thankyou-image" src={thankYouImage} alt="Thank you for your time" />
            <br></br>
            <p>
              Thank you so much for reaching out and taking the time to connect with me. I truly appreciate your interest in my work and the opportunity to learn more about what you have in mind. Your message has been received, and I’ll review it carefully and get back to you as soon as I can.
              I look forward to speaking with you soon!
            </p>
          </div>

        </div>

        <div className="contact-list">
          <a href={`mailto:${EMAIL}`}><small>Email</small><b>{EMAIL}</b></a>
          <a href="tel:+919228223675"><small>Phone</small><b>+91 92282 23675</b></a>
          <a href="https://www.linkedin.com/in/maitri-dhamecha-934340336" target="_blank" rel="noopener noreferrer">
            <small>LinkedIn</small><b>Maitri-Dhamecha</b>
          </a>
          <a href="https://github.com/maitridhamecha178" target="_blank" rel="noopener noreferrer">
            <small>GitHub</small><b>Maitri-Dhamecha</b>
          </a>
          <div className="map">
            <svg viewBox="0 0 400 250" role="img" aria-label="Illustrative map with a pin on Rajkot, Gujarat">
              <rect width="400" height="250" style={{ fill: "var(--bg)" }} />
              <g style={{ stroke: "var(--line)", strokeWidth: 10, fill: "none", strokeLinecap: "round" }}>
                <path d="M-10 70 L410 50" />
                <path d="M-10 190 L410 175" />
                <path d="M90 -10 L110 260" />
                <path d="M300 -10 L285 260" />
                <path d="M-10 130 C120 110 260 160 410 120" />
              </g>
              <g style={{ stroke: "var(--line)", strokeWidth: 4, fill: "none" }}>
                <path d="M-10 30 L410 20" />
                <path d="M-10 240 L410 225" />
                <path d="M200 -10 L195 260" />
                <path d="M20 -10 L30 260" />
                <path d="M370 -10 L365 260" />
                <path d="M110 100 L285 90" />
                <path d="M110 160 L285 150" />
              </g>
              <path d="M-10 215 C80 195 150 235 240 210 S360 200 410 210 L410 260 L-10 260Z" style={{ fill: "var(--accent)", opacity: 0.18 }} />
              <ellipse cx="197" cy="142" rx="16" ry="6" style={{ fill: "var(--ink)", opacity: 0.25 }} />
              <path d="M197 142 C180 118 172 108 172 94 a25 25 0 1 1 50 0 c0 14 -8 24 -25 48z" style={{ fill: "var(--hi)", stroke: "var(--ink)", strokeWidth: 3 }} />
              <circle cx="197" cy="94" r="9" style={{ fill: "var(--ink)" }} />
            </svg>
            <div className="cap">
              <div><b>Rajkot, Gujarat</b><small>Illustrative map, not to scale</small></div>
              <a className="btn ghost" href="https://www.google.com/maps/search/?api=1&query=Rajkot%2C+Gujarat" target="_blank" rel="noopener noreferrer">
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const VIEWS = { home: Home, about: About, projects: Projects, education: Education, contact: Contact };

export default function App() {
  const page = useHashPage();
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    if (theme) document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const dark = theme
      ? theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(dark ? "light" : "dark");
  };

  const View = VIEWS[page];

  return (
    <>
      <header>
        <div className="wrap">
          <a className="logo" href="#home">
            <span className="logo-image">
              <img className="logo-image-content" src={profileImage} alt="" />
            </span>
            Maitri's Portfolio
          </a>
          <nav aria-label="Main">
            {PAGES.map((p) => (
              <a key={p.id} href={`#${p.id}`} aria-current={page === p.id ? "page" : undefined}>
                {p.label}
              </a>
            ))}
          </nav>
          <button id="th" aria-label="Switch light or dark theme" onClick={toggleTheme}>◐</button>
        </div>
      </header>

      <main>
        <section className="page on"><View /></section>
      </main>

      <footer>
        <div className="wrap">
          <div className="footer-brand">
            <a className="footer-name" href="#home">Maitri K. Dhamecha</a>
            <p>Full Stack Developer creating thoughtful digital experiences.</p>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            {PAGES.map((p) => (
              <a key={p.id} href={`#${p.id}`}>{p.label}</a>
            ))}
          </nav>

          <div className="footer-actions">
            <span className="availability"><i aria-hidden="true"></i>Open to work</span>
            <div className="footer-social">
              <a href="https://www.linkedin.com/in/maitri-dhamecha-934340336" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
              <a href="https://github.com/maitridhamecha178" target="_blank" rel="noopener noreferrer" aria-label="GitHub">GH</a>
              <a href={`mailto:${EMAIL}`} aria-label="Email">@</a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Maitri K. Dhamecha</span>
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
