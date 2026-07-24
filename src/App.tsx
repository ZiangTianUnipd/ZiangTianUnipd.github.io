const publications = [
  {
    type: "Journal article · First author",
    title:
      "Tube-based multi-objective robust model predictive steering and torque vectoring control of 4-IWD electric vehicles",
    venue: "Proceedings of the Institution of Mechanical Engineers, Part D: Journal of Automobile Engineering",
  },
  {
    type: "Conference paper · First author · Oral presentation",
    title:
      "Energy Efficiency Oriented Robust Model Predictive Stability Control for Autonomous Electric Vehicles",
    venue: "AVEC ’24 · 16th International Symposium on Advanced Vehicle Control",
  },
  {
    type: "Conference paper · Third author · Oral presentation",
    title: "Design of a Catapulted Self-deployable UAV",
    venue:
      "Journal of Physics: Conference Series · AIIM 2021",
  },
];

const projects = [
  {
    index: "01",
    title: "Multimodal intelligent unmanned platform",
    text: "Developed a dynamics model for a reconfigurable drive platform and designed multi-objective trajectory-tracking control across terrains, balancing tracking accuracy and energy consumption.",
    tag: "National Young Talent Project",
    period: "Research project",
  },
  {
    index: "02",
    title: "Vehicle dynamics domain control functions",
    text: "Developed an MPC-based torque-vectoring control algorithm for multi-objective optimization of motor energy consumption and vehicle handling stability; delivered C++ software, model files and technical reports.",
    tag: "Industry Research Project",
    period: "Mar 2023 — Jul 2023",
    organization: "Shenzhen Poisson Software Technology Co., Ltd.",
    organizationUrl: "https://www.poissonsoft.com/",
  },
  {
    index: "03",
    title: "Distributed drive technology research",
    text: "Developed MPC-based distributed-drive strategies for a four-wheel-legged special-purpose autonomous vehicle. Used phase-diagram analysis to define control constraints, supporting a journal submission and the AVEC ’24 conference paper.",
    tag: "Industry Research Project",
    period: "May 2024 — Present",
    organization: "GAC Group",
    organizationUrl: "https://www.gacgroup.com/cn/",
  },
  {
    index: "04",
    title: "Real-time vehicle dynamics simulation",
    text: "Contributed to a high-fidelity real-time vehicle dynamics platform and evaluated handling stability and ride-comfort responses.",
    tag: "Industry Research Project",
    period: "Research project",
  },
];

const awards = [
  "Beijing Outstanding Graduate & BIT Outstanding Graduate, 2025",
  "BIT Outstanding Graduate Thesis, 2025",
  "Xiaomi Scholarship & BIT First-Class Scholarship",
  "National First Prize, Formula Student Autonomous China",
  "National Second Prize, Challenge Cup Special Competition",
  "National Third Prize, China Postgraduate Mathematical Contest in Modeling",
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Zi'ang Tian home">
          <span className="brand-mark">ZT</span>
          <span>Zi&apos;ang Tian</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#research">Research</a>
          <a href="#experience">Experience</a>
          <a href="#awards">Awards</a>
          <a
            href="https://scholar.google.com/citations?user=RTMEkKMAAAAJ&hl=en&oi=ao"
            target="_blank"
            rel="noreferrer"
          >
            Scholar ↗
          </a>
        </nav>
        <a className="header-cta" href="/ziang-tian-cv.pdf" download>
          Download CV <span aria-hidden="true">↓</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <h1>Zi&apos;ang Tian</h1>
          <p className="hero-lede">
            Developing learning-based optimal control methods for intelligent
            and electrified vehicles.
          </p>
          <p className="hero-affiliation">
            <strong>PhD Student</strong>
            <br />
            Dipartimento di Ingegneria dell&apos;Informazione
            <br />
            Università degli Studi di Padova
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="mailto:ziang.tian@phd.unipd.it">
              Get in touch <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-secondary" href="#research">
              Explore research <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="focus-strip" aria-label="Research interests">
            <span>Deep Learning</span>
            <span>Optimal Control</span>
            <span>Intelligent Vehicles</span>
          </div>
        </div>

        <div className="portrait-wrap">
          <div className="portrait-frame">
            <img
              src="/ziang-tian.jpg"
              alt="Zi'ang Tian standing by the Grand Canal in Venice"
            />
          </div>
          <div className="portrait-note">
            <span className="status-dot" aria-hidden="true" />
            Based in Padova, Italy
          </div>
        </div>
      </section>

      <section className="intro section" id="about">
        <div className="section-kicker">01 · About</div>
        <div className="intro-grid">
          <h2>Control theory, made intelligent.</h2>
          <div className="intro-copy">
            <p>
              I am a PhD student in the Dipartimento di Ingegneria
              dell&apos;Informazione at Università degli Studi di Padova, working
              at the intersection of deep learning and optimal control. My
              research explores how data-driven models can support safe,
              efficient and real-time decision-making for complex dynamical
              systems.
            </p>
            <p>
              Before joining Padova, I completed both my M.Eng. in Vehicle
              Engineering and B.Eng. in Energy and Power Engineering at Beijing
              Institute of Technology.
            </p>
          </div>
        </div>

        <div className="education-grid" aria-label="Education">
          <article>
            <p className="education-date">2025 — 2028 expected</p>
            <h3>PhD · Information Engineering</h3>
            <p>Università degli Studi di Padova</p>
          </article>
          <article>
            <p className="education-date">2022 — 2025</p>
            <h3>M.Eng. · Vehicle Engineering</h3>
            <p>Beijing Institute of Technology</p>
            <span>GPA 3.5 / 4.0 · Top 3.5%</span>
          </article>
          <article>
            <p className="education-date">2018 — 2022</p>
            <h3>B.Eng. · Energy &amp; Power Engineering</h3>
            <p>Beijing Institute of Technology</p>
            <span>GPA 3.3 / 4.0 · Top 3.8%</span>
          </article>
        </div>
      </section>

      <section className="research section" id="research">
        <div className="section-heading">
          <div>
            <div className="section-kicker">02 · Research</div>
            <h2>Selected publications</h2>
          </div>
          <p>
            Robust control, vehicle dynamics and energy-efficient autonomous
            systems.
          </p>
        </div>

        <div className="publication-list">
          {publications.map((publication, index) => (
            <article className="publication" key={publication.title}>
              <span className="publication-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="publication-type">{publication.type}</p>
                <h3>{publication.title}</h3>
                <p className="publication-venue">{publication.venue}</p>
              </div>
              <span className="publication-arrow" aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>

        <div className="patent-note">
          <p>Beyond publications</p>
          <h3>2 invention patents · 1 utility model patent</h3>
          <span>
            Vehicle electronic/electrical architecture optimization,
            self-deploying UAVs and unmanned platforms.
          </span>
        </div>
      </section>

      <section className="projects section" id="experience">
        <div className="section-heading">
          <div>
            <div className="section-kicker">03 · Experience</div>
            <h2>Research in motion</h2>
          </div>
          <p>
            From mathematical models to controllers that work in real time.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.index}>
              <div className="project-topline">
                <span>{project.index}</span>
                <span>{project.period}</span>
              </div>
              <p className="project-tag">{project.tag}</p>
              {project.organization && project.organizationUrl ? (
                <a
                  className="project-organization"
                  href={project.organizationUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.organization} <span aria-hidden="true">↗</span>
                </a>
              ) : null}
              <h3>{project.title}</h3>
              <p>{project.text}</p>
            </article>
          ))}
        </div>

        <article className="internship">
          <div>
            <p className="project-tag">Industry experience</p>
            <h3>Algorithm Engineering Intern</h3>
            <p>Beijing Jingwei HiRain Technologies Co., Ltd.</p>
          </div>
          <p>
            Developed Simulink-based vehicle electronic control algorithms and
            prepared system design specifications and test reports.
          </p>
        </article>
      </section>

      <section className="awards section" id="awards">
        <div className="section-kicker">04 · Recognition</div>
        <div className="awards-grid">
          <div>
            <h2>Awards &amp; honors</h2>
            <p>
              Academic distinction, engineering competitions and research
              excellence.
            </p>
          </div>
          <ol>
            {awards.map((award, index) => (
              <li key={award}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {award}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="contact section">
        <p className="eyebrow">Open to research conversations</p>
        <h2>Let&apos;s build better control systems.</h2>
        <p>
          Interested in optimal control, learning-based methods or intelligent
          vehicles? I&apos;d be glad to connect.
        </p>
        <div className="contact-actions">
          <a className="button button-light" href="mailto:ziang.tian@phd.unipd.it">
            ziang.tian@phd.unipd.it <span aria-hidden="true">↗</span>
          </a>
          <a
            className="button button-scholar"
            href="https://scholar.google.com/citations?user=RTMEkKMAAAAJ&hl=en&oi=ao"
            target="_blank"
            rel="noreferrer"
          >
            Google Scholar <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer>
        <div>
          <span className="brand-mark">ZT</span>
          <span>Zi&apos;ang Tian</span>
        </div>
        <p>PhD Student · Padova, Italy</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
