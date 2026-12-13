import {
  ArrowDown,
  ArrowUpRight,
  Lightbulb,
  Users,
  Image as ImageIcon,
  Github,
} from "lucide-react";

import "./App.css";

const sections = [
  { id: "project-mission", label: "Project Mission" },
  { id: "research", label: "User Group & Research" },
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
          <span className="logo-mark">HCI</span>
          <span>Franklin W. Olin College of Engineering · Human Computer Interaction Fall 2026</span>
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
              NAVYA TIWARI · DAVID BARSOUM · LEA VOYTOVYCH · TITILAYO OSHINOWO
            </span>

            <h1>
              Vibe
              <br />
              <span>Blocks</span>
            </h1>

            <p className="hero-description">
              VibeBlocks aims to keep the speed and convenience of agentic coding while letting developers keep a real understanding of what their  software does.
            </p>

            <div className="hero-buttons">
              <a href="#project-mission" className="primary-button">
                Explore the project <ArrowDown size={16} />
              </a>

              <a href="https://github.com/flipper-slipper/tldn" className="secondary-button">
                Our Project on GitHub <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <figure className="project-figure">
  <img
    src={`${import.meta.env.BASE_URL}images/vibeblocks.png`}
    alt="VibeBlocks final interface"
  />
</figure>
          </div>

        </section>

        {/* PROJECT MISSION */}
<section className="section overview" id="project-mission">
  <SectionHeading
    title="Project Mission"
    subtitle="Our How Might We Statement and Our Project Goal."
  />

  {/* PROJECT BACKGROUND */}
  <div className="mission-description">
    <p>
      Vibe coding means to build software by prompting AI agents instead of writing the code yourself. 
      It has quickly become a common way of working for engineers and students alike. Looking at our peers, 
      we noticed that many of them no longer fully understand the code their agents write. Over time that gap grows: the 
      codebase gets bigger while the person responsible for it understands less of it. For  some people, it also takes the fun out of 
      engineering because the work starts to feel like nothing more than prompting a machine. 

      <br /><br />

      Our project, VibeBlocks, aims to keep the speed and convenience of agentic coding while letting developers keep a real 
      understanding of what their  software does. The value behind it is what we describe as ‘dignity’. A developer should be 
      able to say “I didn’t write every line, but I know that my software does. This code is a clear box, not a black box”.

      <br /><br />

      Join us as we walk you through our story of developing this. 
      We’ll enchant you with the different phases from ideation to low medium and high fidelity, and what we learned ultimately. 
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

  <figure className="project-figure">
  <img
    src={`${import.meta.env.BASE_URL}images/scope.png`}
    alt="Project inspiration and problem space"
  />
  <figcaption>
    <strong>Project Inspiration</strong>
    <span>
      An overview of the initial problem space and inspiration
      behind our exploration of interactive code abstractions.
    </span>
  </figcaption>
</figure>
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

  <div className="literature-content">
    <p>
      Our literature review was based off of research on vibe coding,
      AI-assisted programming, code comprehension, and critical
      thinking. For the most part we used published papers from ACM conferences.
      Across these studies, we found that while AI
      coding tools make software development faster and more
      accessible, they can also make it difficult for developers
      to evaluate generated code and understand how it works.
      Research on vibe coding highlights the different ways
      people interact with AI-generated code, from relying on AI
      entirely to actively reviewing and adapting its outputs.
      Other studies explore how AI-assisted programming affects
      learning, collaboration, and critical thinking. We also
      examined CodeVoyager, an application that uses interactive
      visual aids to improve code comprehension. Together, these
      papers helped establish the motivation behind VibeBlocks
      and informed our design direction, particularly our goal
      of helping developers better understand, question, and
      modify AI-generated code.
    </p>

    <figure className="project-figure">
      <img
        src={`${import.meta.env.BASE_URL}images/acm.jpg`}
        alt="Logo of ACM"
      />
    </figure>
  </div>
</div>

  {/* FOCUS GROUP */}
  <div className="focus-group">
    <div className="focus-group-heading">
      <span className="small-heading">02 / FOCUS GROUP</span>
      <h3>Our Three Engagements: Software Developers</h3>

      <p>
        We interviewed 3 different Software Developers with prior software development experience who already use 
        AI coding tools as part of their workflow. We specifically looked for participants who had familiarity with 
        using AI to generate or modify code, while recruiting across different levels of professional and programming 
        experience. The goal of these engagements was allow them to test out our low-fidelity prototype.
      </p>
    </div>

    <div className="participant-grid">

      {/* PARTICIPANT ONE */}
<article className="participant-card">
  <span className="participant-number">PARTICIPANT 01</span>
  <div className="participant-icon">
    <Users size={24} />
  </div>

  <h3>P-101</h3>

  <span className="participant-label">
    Development Background
  </span>
  <p>
    A student with 4 years of coding experience and previous
    software engineering internships. Demonstrated strong
    familiarity with vibe coding.
  </p>

  <div className="participant-divider" />

  <span className="participant-label">
    Perspective & Discussion
  </span>
  <p>
    Highlighted concerns about AI modifying files or code
    that users did not explicitly request. Emphasized that
    developers still need to review and understand generated
    code, especially in professional environments where they
    are responsible for their work.
  </p>

  <div className="participant-divider" />

  <span className="participant-label">
    Key Takeaway
  </span>
  <p>
    VibeBlocks should provide clear file-level visibility
    into AI-generated changes and allow users to review
    code before accepting modifications.
  </p>
</article>

{/* PARTICIPANT TWO */}
<article className="participant-card">
  <span className="participant-number">PARTICIPANT 02</span>
  <div className="participant-icon">
    <Users size={24} />
  </div>

  <h3>P-102</h3>

  <span className="participant-label">
    Development Background
  </span>
  <p>
    Director of Engineering with 20 years of coding experience
    across software development, management, and consulting.
    Demonstrated strong familiarity with vibe coding.
  </p>

  <div className="participant-divider" />

  <span className="participant-label">
    Perspective & Discussion
  </span>
  <p>
    Emphasized the importance of accurate system diagrams
    that follow software engineering conventions. Suggested
    adapting diagrams to different user backgrounds and
    breaking AI-generated code into smaller blocks that
    users can review before implementation. Also raised
    concerns about AI hallucinations, code readability,
    and scalability.
  </p>

  <div className="participant-divider" />

  <span className="participant-label">
    Key Takeaway
  </span>
  <p>
    VibeBlocks should prioritize accurate visualizations,
    adaptable diagram views, readable code, and opportunities
    for users to review and authorize AI-generated changes.
  </p>
</article>

{/* PARTICIPANT THREE */}
<article className="participant-card">
  <span className="participant-number">PARTICIPANT 03</span>
  <div className="participant-icon">
    <Users size={24} />
  </div>

  <h3>P-103</h3>

  <span className="participant-label">
    Development Background
  </span>
  <p>
    Operations Manager with 13 years of coding experience,
    including software engineering internships and
    professional experience. Demonstrated strong familiarity
    with vibe coding.
  </p>

  <div className="participant-divider" />

  <span className="participant-label">
    Perspective & Discussion
  </span>
  <p>
    Focused on how users navigate between different levels
    of system diagrams and code. Suggested that zooming
    should allow users to explore diagrams, while switching
    from a visual representation to code should require a
    separate, intentional interaction.
  </p>

  <div className="participant-divider" />

  <span className="participant-label">
    Key Takeaway
  </span>
  <p>
    VibeBlocks should maintain consistent and predictable
    interactions, allowing users to explore diagrams through
    zooming and access code through deliberate actions
    such as clicking.
  </p>
</article>

    </div>
  </div>

  {/* SYNTHESIS */}
  <div className="research-synthesis">
    <span className="small-heading">03 / RESEARCH SYNTHESIS</span>
    <h3>Connecting the Perspectives</h3>
    <p>
    Through our three low-fidelity engagements, we gathered feedback
    on how users interact with AI coding tools and what they would
    want from a more visual programming environment. We organized
    our observations and participant feedback through affinity
    mapping to identify common themes and extract six key insights.
    Across these discussions, we found that developers are
    increasingly interested in understanding the overall structure
    of their software rather than focusing exclusively on individual
    lines of code. However, they still value access to the underlying
    code and want control over AI-generated changes. Participants
    also emphasized the importance of accurate system diagrams,
    customizable levels of abstraction, and intuitive interactions
    between visual representations and code. These findings
    influenced our transition away from a Scratch-inspired
    block-based programming tool toward interactive visual
    abstractions that allow users to explore existing codebases,
    review AI-generated changes, and better understand how their
    software works. Moving into medium-fidelity prototyping, we
    aim to explore these interactions further through a more
    interactive, diagram-based interface.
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
                  The initial idea was to create a more visual interface for coding; something akin to Scratch’s blocks that users drag and drop. 
                  That would replace the agent writing all of the code. However, through interviews, we quickly came to realize that users do not want 
                  to write code so granularly. They prefer their agent to write everything and they just guide the agent in the correct direction. 
                  The interviewees tended to focus on understanding, believing that it is too difficult to understand what the agent does in a quick time frame. 
                  Many coders seem to rarely look at their raw lines and would rather exclusively interact with Claude or Codex through the graphical interface. 

                  <br /><br />

                  This new knowledge shifted our idea to focus on developing a new way to seamlessly visualize agent-written software. As we increased our fidelity, 
                  we narrowed the scope of our project. 

                </p>
              </div>
              <figure className="project-figure">
  <img
    src={`${import.meta.env.BASE_URL}images/early.png`}
    alt="Project inspiration and mood board"
  />
  <figcaption>
    <strong>Early Ideation</strong>
    <span>
      A mood board featuring different focus areas that we wanted VibeBlocks to do.
    </span>
  </figcaption>
</figure>
            </div>

            <div className="process-item">
              <span>02</span>
              <div>
                <h3>Low-Fidelity Phase</h3>
                <p>
                  The low-fidelity phase was when we talked to our first group of potential users and, in our opinion, 
                  has been the most helpful. We interviewed three users of agentic coding: a student, a medium-experience
                  engineer, and a veteran manager. These broad roles gave us a breadth of feedback. 

                  <br /><br />

                  Users were excited about visualizing an entire codebase with diagrams to keep up with their agent. 
                  They suggested useful changes like using industry standard notation (like the C4 architecture diagrams) 
                  instead of developing our own, as well as making sure the tool scales to large repositories so they work 
                  in corporate settings. 
                </p>
              </div>
              <figure className="project-figure">
  <img
    src={`${import.meta.env.BASE_URL}images/low.png`}
    alt="Project low-fidelity prototype"
  />
  <figcaption>
    <strong>Low-Fidelity Wireframe</strong>
    <span>
      One out of our two wireframes of our Scratch-Inspired UI. Where the user would prompt the the extension to to 
      give them their desired code blocks needed (giving them customization access). Once those blocks are generated, 
      they will appear on the right panel where the user can drag and drop those elements to then develop the code. 
    </span>
  </figcaption>
</figure>
            </div>

            <div className="process-item">
              <span>03</span>
              <div>
                <h3>Medium Fidelity Prototypes</h3>
                <p>
                  In this phase, we first worked on our ‘How Might We’ statement about developing the technology used, our 
                  people group, and the context. We made sure to specify that VibeBlocks was geared towards vibecoders, 
                  allowing them to have interactive code abstractions in order for them to properly understand the code they 
                  work with. This statement served as our building blocks to developing our medium fidelity prototype on Figma. 

                  <br /><br />

                  Additionally, based on the feedback that we received from the low fidelity prototype phase, we geared our focus 
                  to making VibeBlocks to be based off of C4 System diagrams while mapping user needs and values to focus on these 
                  key features: zooming into different levels of the diagram, having agent interaction to start from pre-design repo, 
                  agent to start up a new project, and then having an undo and review history feature.
                </p>
              </div>
              <figure className="project-figure">
  <img
    src={`${import.meta.env.BASE_URL}images/medium.png`}
    alt="Project medium-fidelity prototype"
  />
  <figcaption>
    <strong>Medium-Fidelity Prototype</strong>
    <span>
      Simple layout of the C4 diagram with a codebase for our medium fidelity prototype.
    </span>
  </figcaption>
</figure>
            </div>

            <div className="process-item">
              <span>04</span>
              <div>
                <h3>High Fidelity Prototype</h3>
                <p>
                  In the high-fidelity phase, we built the final implementation. It integrates VibeBlocks with Claude as a skill 
                  and through MCP, so it fits the agentic workflows developers already use. 

                  <br /><br />

                  We plan to publish our findings about this project in the CHI research competition. Our experiment plans to measure 
                  EEG while participants complete a task with and without VibeBlocks, so we measure the difference in engagement between 
                  using a strictly textual approach (most common today) and our new graphical approach. 
                </p>
              </div>
              <figure className="project-figure">
  <img
    src={`${import.meta.env.BASE_URL}images/high.png`}
    alt="Project high-fidelity prototype"
  />
  <figcaption>
    <strong>High-Fidelity Prototype</strong>
    <span>
      Our High-Fidelity Output of VibeBlocks.
    </span>
  </figcaption>
</figure>
            </div>

          </div>
        </section>

       {/* SOLUTION */}
<section className="section solution" id="solution">
  <SectionHeading
    number="04"
    title="The Final Design"
    subtitle="Meet VibeBlocks."
  />

  <div className="solution-intro">
    <p>
      VibeBlocks is an interactive visual environment that
      helps developers explore software architecture and
      manage AI-generated code changes. Explore its core
      features below and visit our GitHub repository to
      get started.
    </p>
  </div>

  <figure className="project-figure">
  <img
    src={`${import.meta.env.BASE_URL}images/vibeblocks.png`}
    alt="VibeBlocks final interface"
  />
</figure>

  <div className="feature-grid">
    <div>
      <h3>01. Zoomable System Diagrams</h3>
      <p>
        Navigate through the four levels of the C4 model:
        Context, Container, Component, and Code. UML diagrams
        provide more detailed representations, with access
        to the underlying source code throughout.
      </p>
    </div>

    <div>
      <h3>02. Existing Repository Integration</h3>
      <p>
        Import an existing GitHub repository and generate
        an architecture diagram. The AI agent proposes
        changes directly within the diagram, allowing users
        to review, modify, approve, or reject a plan before
        implementation.
      </p>
    </div>

    <div>
      <h3>03. New Project Creation</h3>
      <p>
        Describe a new application and let the AI agent
        generate an initial system architecture. Users can
        explore the proposed design, receive explanations
        about architectural decisions, and approve the
        structure before code is generated.
      </p>
    </div>

    <div>
      <h3>04. Selective Undo</h3>
      <p>
        Review a history of AI-generated changes and see
        which files each modification affected. Users can
        select individual changes to reverse, with warnings
        when later edits may be affected.
      </p>
    </div>

    <div>
      <h3>05. EEG Integration</h3>
      <p>
        An additional EEG component is included as part
        of the VibeBlocks project, alongside the four
        core task flows.
      </p>
    </div>
  </div>

  <div className="solution-figma-link">
    <a
      href="https://github.com/flipper-slipper/tldn"
      target="_blank"
      rel="noreferrer"
      className="github-button"
    >
      <Github size={18} />
      View GitHub & Set Up VibeBlocks
      <ArrowUpRight size={16} />
    </a>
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
    <figure className="project-figure">
      <img
        src={`${import.meta.env.BASE_URL}images/tests.png`}
        alt="User Testing out VibeBlocks"
      />
    </figure>

    <div>
      <span className="small-heading">WHAT WE LEARNED</span>
      <h3>Testing helped us understand what worked.</h3>
      <p>
        We tested VibeBlocks with four participants to explore how
        people approach an unfamiliar JavaScript library using
        VibeBlocks compared to ChatGPT alone. Each participant used
        both interfaces with either Day.js or date-fns, allowing us
        to compare code exploration, task completion, and efficiency.
      </p>

      <ul>
        <li>
          <strong>Code Exploration:</strong> Three participants opened
          individual blocks to understand a function before editing it.
        </li>
        <li>
          <strong>AI Assistance:</strong> Three of four participants
          asked the AI for help while working with blocks, showing how
          AI assistance can support code exploration.
        </li>
        <li>
          <strong>Navigation Challenges:</strong> Participants sometimes
          struggled to find where to start or locate the surrounding
          code beyond an individual block.
        </li>
      </ul>

      <span className="small-heading">WHAT WE EVALUATED</span>
      <p>
        We tracked task completion times, participant interactions,
        feature usage, and comprehension scores. We also examined
        how participants explored files, inspected blocks, edited
        code, and used AI assistance. Our small sample helped identify
        usability opportunities rather than draw conclusions about
        developers broadly.
      </p>

      <span className="small-heading">WHAT WE WOULD IMPROVE</span>
      <p>
        We would add a guided starting point, make switching between
        individual blocks and full files easier, and clarify how to
        edit and run code and understand the effects of changes.
        Participant feedback will help us prioritize these improvements.
      </p>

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
              We had many successes throughout the semester. We worked well as a team, and were all pretty good at communicating. 
              We all contributed ideas during discussions, delegated work fairly, and got along overall. We each had various 
              strengths that complimented one another, such as more familiarity with Figma or Claude, more thorough experience with 
              research, or strong writing skills. We were efficient, always getting things done on time and making good use of our 
              meetings. We also all cared about similar issues, which allowed us to develop a better project that had more 
              actionable, real-world solutions. 

              <br /><br />

              We did have some points of contention, though. One of the biggest ones was the use of AI for our coding. Originally, 
              several of us had wanted to not use AI for the code at all, due to the fact that we were planning to publish the 
              research and/or as a personal value. However, some disagreed because of how limited our time frame for the project was, 
              since they wanted to be able to get a working draft as soon as possible. This led to a few different discussions, but we 
              reached a compromise at the end. We decided to take on more of a hybrid approach, doing some code by hand and some with 
              an agent.
             </p>

             <h3>Skills We Gained</h3>
    <p>We each came away with some new skills, including:</p>

    <h4>Technical Skills</h4>
    <ul>
      <li>
        <strong>C4 Architecture Diagrams.</strong> These are industry-standard diagrams that we'll be using as we work on larger projects.
      </li>
      <li>
        <strong>Figma.</strong> We learned to build a real UI and design systems.
      </li>
      <li>
        <strong>Agentic Tooling.</strong> We built Claude skills and MCP integrations.
      </li>
      <li>
        <strong>Iterative Design.</strong> We worked through three iterations of our project, building on the design skills we learned in CD.
      </li>
    </ul>

    <h4>Impact-Oriented Skills</h4>
    <ul>
      <li>We identified a real societal need through personal experiences and talking to others.</li>
      <li>We were inspired by and built on existing work from studies that had previously shown the usefulness of visualizing software.</li>
      <li>We integrated feedback from users, based on things like issues with usability and formatting.</li>
    </ul>
  </div>
</section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div>
          <span className="logo-mark">HCI</span>
          <h3>Human Computer Interaction</h3>
          <p>Franklin W. Olin College of Engineering · Fall 2026</p>
        </div>

        <a href="#home">
          Back to top ↑
        </a>
      </footer>

    </div>
  );
}

export default App;
