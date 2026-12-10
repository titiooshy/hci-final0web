import {
  ArrowDown,
  ArrowUpRight,
  Lightbulb,
  Users,
  PencilRuler,
  Image as ImageIcon,
} from "lucide-react";

import "./App.css";

const sections = [
  { id: "project-mission", label: "Project Mission" },
  { id: "research", label: "Research" },
  { id: "process", label: "Design Process" },
  { id: "solution", label: "Final Design" },
  { id: "testing", label: "Testing" },
  { id: "reflection", label: "Reflection" },
];

function ImagePlaceholder({ label, className = "" }) {
  return (
    <div className={`image-placeholder ${className}`}>
      <ImageIcon size={30} />
      <p>{label}</p>
      <span>Replace with final project image</span>
    </div>
  );
}

function SectionHeading({ number, title, subtitle }) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}

function App() {
  return (
    <div className="website">

      {/* NAVIGATION */}
      <header className="header">
        <a href="#home" className="logo">
          <span className="logo-mark">V</span>
          <span>VibeBlocks · Human Computer Interaction</span>
        </a>

        <nav>
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.label}
            </a>
          ))}
        </nav>
      </header>

      <main>

        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">
              FRANKLIN W. OLIN COLLEGE OF ENGINEERING · FALL 2026
            </span>

            <h1>
              Vibe
              <br />
              <span>Blocks</span>
            </h1>

            <p className="hero-description">
              Description of our product
            </p>

            <div className="hero-buttons">
              <a href="#overview" className="primary-button">
                Explore the project <ArrowDown size={16} />
              </a>

              <a href="#reflection" className="secondary-button">
                Our reflection <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <ImagePlaceholder label="Final project visual" />
          </div>

        </section>

        {/* PROJECT MISSION */}
<section className="section overview" id="project-mission">
  <SectionHeading
    title="Project Mission"
    subtitle="Our How Might We Statement and Our Goal."
  />

  {/* PROJECT BACKGROUND */}
  <div className="mission-description">
    <p>
      Paragraph about VibeBlocks

      <br /><br />

      Goal of our team tie into the how might we.
    </p>
  </div>

  {/* HOW MIGHT WE */}
  <div className="how-might-we">
    <Lightbulb size={30} />

    <span className="small-heading">
      HOW MIGHT WE...
    </span>

    <h3>
      How might we use interactive code abstractions to help
      vibe coders more easily modify AI-generated code while
      developing a deeper understanding of how it works?
    </h3>
  </div>

  <ImagePlaceholder label="Project inspiration or problem space" />
</section>

        
{/* RESEARCH */}
<section className="section research" id="research">
  <SectionHeading
    title="Understanding Our Users"
    subtitle="Exploring existing research and perspectives from software developers."
  />

  {/* LITERATURE REVIEW */}
  <div className="literature-review">
    <div className="research-label">
      <Lightbulb size={24} />
      <span className="small-heading">01 / LITERATURE REVIEW</span>
    </div>

    <h3>Building on Existing Research</h3>

    <p>
      We review papers related to our project.
    </p>

    <ImagePlaceholder label="Related papers, literature review, and research findings" />
  </div>

  {/* FOCUS GROUP */}
  <div className="focus-group">
    <div className="focus-group-heading">
      <span className="small-heading">02 / FOCUS GROUP</span>
      <h3>Three Perspectives on Software Development</h3>

      <p>
        We interviewed 3 different SDE's across different skillsets
      </p>
    </div>

    <div className="participant-grid">

      {/* PARTICIPANT ONE */}
      <article className="participant-card">
        <span className="participant-number">PARTICIPANT 01</span>
        <div className="participant-icon">
          <Users size={24} />
        </div>

        <h3>Participant One</h3>

        <span className="participant-label">
          Development Background
        </span>
        <p>
          Add a brief description of this participant's
          software development and engineering experience.
        </p>

        <div className="participant-divider" />

        <span className="participant-label">
          Perspective & Discussion
        </span>
        <p>
          Describe their experiences, opinions, and
          contributions to the focus group discussion.
        </p>

        <div className="participant-divider" />

        <span className="participant-label">
          Key Takeaway
        </span>
        <p>
          Highlight an important insight from this
          participant's perspective.
        </p>
      </article>

      {/* PARTICIPANT TWO */}
      <article className="participant-card">
        <span className="participant-number">PARTICIPANT 02</span>
        <div className="participant-icon">
          <Users size={24} />
        </div>

        <h3>Participant Two</h3>

        <span className="participant-label">
          Development Background
        </span>
        <p>
          Add a brief description of this participant's
          software development and engineering experience.
        </p>

        <div className="participant-divider" />

        <span className="participant-label">
          Perspective & Discussion
        </span>
        <p>
          Describe their experiences, opinions, and
          contributions to the focus group discussion.
        </p>

        <div className="participant-divider" />

        <span className="participant-label">
          Key Takeaway
        </span>
        <p>
          Highlight an important insight from this
          participant's perspective.
        </p>
      </article>

      {/* PARTICIPANT THREE */}
      <article className="participant-card">
        <span className="participant-number">PARTICIPANT 03</span>
        <div className="participant-icon">
          <Users size={24} />
        </div>

        <h3>Participant Three</h3>

        <span className="participant-label">
          Development Background
        </span>
        <p>
          Add a brief description of this participant's
          software development and engineering experience.
        </p>

        <div className="participant-divider" />

        <span className="participant-label">
          Perspective & Discussion
        </span>
        <p>
          Describe their experiences, opinions, and
          contributions to the focus group discussion.
        </p>

        <div className="participant-divider" />

        <span className="participant-label">
          Key Takeaway
        </span>
        <p>
          Highlight an important insight from this
          participant's perspective.
        </p>
      </article>

    </div>
  </div>

  {/* SYNTHESIS */}
  <div className="research-synthesis">
    <span className="small-heading">03 / RESEARCH SYNTHESIS</span>
    <h3>Connecting the Perspectives</h3>
    <p>
      We made a focus group along with doing literature review with related papers to our
    </p>
  </div>

</section>


        {/* PROCESS */}
        <section className="section process" id="process">
          <SectionHeading
            title="The Design Process"
            subtitle="From initial ideas to increasingly refined prototypes."
          />

          <div className="process-list">
            <div className="process-item">
              <span>01</span>
              <div>
                <h3>Ideation</h3>
                <p>
                  Project idea and first steps
                </p>
              </div>
              <ImagePlaceholder label="Early sketches" />
            </div>

            <div className="process-item">
              <span>02</span>
              <div>
                <h3>Low-Fidelity Prototypes</h3>
                <p>
                  Show your initial prototypes 
                </p>
              </div>
              <ImagePlaceholder label="Low-fidelity prototype" />
            </div>

            <div className="process-item">
              <span>03</span>
              <div>
                <h3>Medium Fidelity Prototypes</h3>
                <p>
                  Fill in with the changes
                </p>
              </div>
              <ImagePlaceholder label="Design iterations" />
            </div>

            <div className="process-item">
              <span>04</span>
              <div>
                <h3>High Fidelity Prototype</h3>
                <p>
                  Fill in with the changes
                </p>
              </div>
              <ImagePlaceholder label="Low-fidelity prototype" />
            </div>

          </div>
        </section>

        {/* SOLUTION */}
        <section className="section solution" id="solution">
          <SectionHeading
            number="04"
            title="The Final Solution"
            subtitle="Bringing research and design decisions together."
          />

          <div className="solution-intro">
            <div>
              <span className="small-heading">OUR DESIGN</span>
              <h3>Introducing our final prototype.</h3>
              <p>
                Present your final design and explain how it
                responds to the needs and challenges identified
                throughout your research.
              </p>
            </div>

            <a href="#testing" className="text-link">
              See testing results <ArrowUpRight size={16} />
            </a>
          </div>

          <ImagePlaceholder
            label="Final prototype showcase"
            className="large-image"
          />

          <div className="feature-grid">
            <div>
              <h3>Feature One</h3>
              <p>Describe an important feature of your solution.</p>
            </div>
            <div>
              <h3>Feature Two</h3>
              <p>Explain another important design decision.</p>
            </div>
            <div>
              <h3>Feature Three</h3>
              <p>Highlight how your solution supports users.</p>
            </div>
          </div>
        </section>

        {/* TESTING */}
        <section className="section testing" id="testing">
          <SectionHeading
            number="05"
            title="Testing & Evaluation"
            subtitle="Learning from users and improving our design."
          />

          <div className="testing-grid">
            <ImagePlaceholder label="User testing photographs" />

            <div>
              <span className="small-heading">WHAT WE LEARNED</span>
              <h3>Testing helped us understand what worked.</h3>
              <p>
                Describe your testing methods, participant feedback,
                observations, and the changes you made afterward.
              </p>

              <ul>
                <li>Important observation one</li>
                <li>Important observation two</li>
                <li>Important observation three</li>
              </ul>
            </div>
          </div>
        </section>

        {/* REFLECTION */}
        <section className="section reflection" id="reflection">
          <SectionHeading
            number="06"
            title="Reflection"
            subtitle="Looking back on our design journey."
          />

          <div className="reflection-content">
            <h3>
              Design is not a linear process.
            </h3>
            <p>
              Refelection based off of joureny mapping 
            </p>
          </div>

          <ImagePlaceholder label="Team photo or project documentation" />
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div>
          <span className="logo-mark">H</span>
          <h3>Human-Centered Design</h3>
          <p>Olin College of Engineering · Fall 2025</p>
        </div>

        <a href="#home">
          Back to top ↑
        </a>
      </footer>

    </div>
  );
}

export default App;
