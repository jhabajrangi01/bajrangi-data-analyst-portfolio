import { useState } from 'react'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <>
      <header>
        <h1>Bajrangi Kumar Jha</h1>

        <button
          className="hamburger-menu"
          type="button"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

        <nav
          id="primary-navigation"
          className={`nav-menu ${isMenuOpen ? 'active' : ''}`}
        >
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a href="#certifications" onClick={closeMenu}>Certifications</a>
          <a href="#resume" onClick={closeMenu}>Resume</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero-section">
          <p className="hero-intro">Hello, I'm</p>

          <h2>Bajrangi Kumar Jha</h2>

          <h3>Aspiring Data Analyst | Power BI Developer</h3>

          <p>
            I work with SQL, Python, Excel, and Power BI to explore data,
            discover insights, and create dashboards that support
            better decision-making.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View My Projects
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>
        </section>

        <section id="about">
          <h2>About Me</h2>

          <p>
            I am an aspiring Data Analyst with a background in Computer
            Applications and a strong interest in data-driven decision-making.
            I work with SQL, Python, Excel, and Power BI to clean and analyze
            data, identify trends, and build interactive dashboards.
          </p>

          <p>
            I have completed projects involving retail and sales analytics,
            where I explored customer behavior, product performance, and
            business trends. I am looking for opportunities to apply my
            analytical skills and continue learning in the field of data analytics.
          </p>
        </section>

        <section id="skills">
          <h2>Skills</h2>

          <div className="skills-group">
            <h3>Data Analysis</h3>
            <p>Data Cleaning, Exploratory Data Analysis, Data Transformation, Descriptive Statistics</p>
          </div>

          <div className="skills-group">
            <h3>Tools & Visualization</h3>
            <p>Microsoft Excel, Power BI, Power Query, DAX, Dashboard Development, KPI Reporting</p>
          </div>

          <div className="skills-group">
            <h3>Programming & Querying</h3>
            <p>SQL, MySQL, Python, SQL Joins, Aggregations, Window Functions</p>
          </div>

          <div className="skills-group">
            <h3>Python Libraries & Version Control</h3>
            <p>Pandas, NumPy, Git, GitHub</p>
          </div>
        </section>



        <section id="projects">
          <h2>My Projects</h2>

          {/* Project 1 - QuickCart 360 */}

          <article className="project-card">
            <h3>QuickCart 360 – Sales Analytics Dashboard</h3>

            <p>
              An end-to-end retail analytics project developed to analyze
              customer behavior, product performance, order trends, and
              regional sales data.
            </p>

            <p>
              <strong>Technologies:</strong> SQL, Python, Power BI
            </p>

            <p><strong>Key Work:</strong></p>

            <ul>
              <li>Created a relational database with four tables.</li>
              <li>Analyzed customer and order information.</li>
              <li>Explored product performance and sales trends.</li>
              <li>Developed dashboards for business insights.</li>
            </ul>

            <p>
              <strong>Dashboard Sections:</strong>{' '}
              Overview, Customer Analytics, Order & Product Analytics,
              Sales & Region Analytics.
            </p>

            <div className="project-gallery">

              <figure>
                <img
                  src="/quickcart360-media/quickcart360/quickcart360-overview.png"
                  alt="QuickCart 360 Executive Overview Dashboard"
                  loading="lazy"
                />
                <figcaption>Executive Overview</figcaption>
              </figure>

              <figure>
                <img
                  src="/quickcart360-media/quickcart360/quickcart360-customer-analytics.png"
                  alt="QuickCart 360 Customer Analytics Dashboard"
                  loading="lazy"
                />
                <figcaption>Customer Analytics</figcaption>
              </figure>

              <figure>
                <img
                  src="/quickcart360-media/quickcart360/quickcart360-order-product-analytics.png"
                  alt="QuickCart 360 Order and Product Analytics Dashboard"
                  loading="lazy"
                />
                <figcaption>Order & Product Analytics</figcaption>
              </figure>

              <figure>
                <img
                  src="/quickcart360-media/quickcart360/quickcart360-sales-region-analytics.png"
                  alt="QuickCart 360 Sales and Region Analytics Dashboard"
                  loading="lazy"
                />
                <figcaption>Sales & Region Analytics</figcaption>
              </figure>

            </div>

            <div className="project-demo">
              <h4>QuickCart 360 – Project Demo</h4>

              <video
                controls
                preload="metadata"
                poster="/quickcart360-media/quickcart360/quickcart360-overview.png"
              >
                <source
                  src="/quickcart360-media/quickcart360/quickcart360-demo.mp4"
                  type="video/mp4"
                />
                Your browser does not support video playback.
              </video>
            </div>

            <p className="project-link">
              <a
                href="https://github.com/jhabajrangi01/quickcart-360"
                target="_blank"
                rel="noreferrer"
              >
                View Project on GitHub
              </a>
            </p>
          </article>

          {/* Project 2 - Sales Data Analysis */}

          <article className="project-card">
            <h3>Sales Data Analysis Dashboard</h3>

            <p>
              An interactive sales analytics dashboard designed to explore
              sales performance, profitability, product performance,
              and business trends using transaction data.
            </p>

            <p>
              <strong>Technologies:</strong> SQL, Power BI
            </p>

            <p><strong>Key Work:</strong></p>

            <ul>
              <li>Analyzed sales transaction data.</li>
              <li>Explored sales and profit performance.</li>
              <li>Evaluated product performance.</li>
              <li>Presented business trends through dashboard visuals.</li>
            </ul>

            <h4>Dashboard Screenshots</h4>

            <div className="project-gallery">

              <figure>
                <img
                  src="/sales-data-analysis-4-images/sales-data-analysis/sales-data-analysis-overview.png"
                  alt="Sales Data Analysis Overview Dashboard"
                  loading="lazy"
                />
                <figcaption>Sales Overview</figcaption>
              </figure>

              <figure>
                <img
                  src="/sales-data-analysis-4-images/sales-data-analysis/sales-data-analysis-comparison.png"
                  alt="Sales Profit and Quantity Comparison"
                  loading="lazy"
                />
                <figcaption>Sales, Profit & Quantity Comparison</figcaption>
              </figure>

              <figure>
                <img
                  src="/sales-data-analysis-4-images/sales-data-analysis/sales-data-analysis-edit-interaction.png"
                  alt="Sales Dashboard Edit Interaction"
                  loading="lazy"
                />
                <figcaption>Edit Interaction</figcaption>
              </figure>

              <figure>
                <img
                  src="/sales-data-analysis-4-images/sales-data-analysis/sales-data-analysis-top-bottom-products.png"
                  alt="Top and Bottom 5 Product Analysis"
                  loading="lazy"
                />
                <figcaption>Top & Bottom 5 Product Analysis</figcaption>
              </figure>

            </div>

            <p className="project-link">
              <a
                href="https://github.com/jhabajrangi01/Sales-Data-Analysis"
                target="_blank"
                rel="noreferrer"
              >
                View Project on GitHub
              </a>
            </p>
          </article>

        </section>


        <section id="education">
          <h2>Education</h2>

          <article className="education-item">
            <h3>Master of Computer Applications (MCA)</h3>
            <p>Galgotia’s College of Engineering and Technology, Greater Noida</p>
            <p>2024–2026 | CGPA: 7.5/10</p>
          </article>

          <article className="education-item">
            <h3>Bachelor of Computer Applications (BCA)</h3>
            <p>C M College, Darbhanga, Bihar</p>
            <p>2020–2023 | CGPA: 8.00/10</p>
          </article>
        </section>

        <section id="certifications">
          <h2>Certifications</h2>

          <ul>
            <li>Complete Data Analyst Bootcamp – Udemy</li>
            <li>Deloitte Data Analytics Job Simulation – Forage</li>
            <li>Microsoft Power BI Skill Course</li>
            <li>Microsoft Excel Skill Course</li>
          </ul>
        </section>
        <section id="resume">
          <h2>Resume</h2>

          <p>
            View or download my resume to learn more about my skills,
            education, and projects.
          </p>

          <div className="resume-actions">
            <a
              href="/Bajrangi_Data_Anlayst_Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              View My Resume
            </a>

            <a
              href="/Bajrangi_Data_Anlayst_Resume.pdf"
              download="Bajrangi_Kumar_Jha_Resume.pdf"
            >
              Download My Resume
            </a>
          </div>
        </section>

        <section id="contact">
          <h2>Contact Me</h2>

          <p>
            I am interested in Data Analyst and Power BI opportunities.
            Feel free to connect with me.
          </p>
          <p className="contact-email">
            <strong>Email:</strong>{' '}
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=jhabajrangi2002@gmail.com"
              target="_blank"
              rel="noreferrer">
              jhabajrangi2002@gmail.com
            </a>
          </p>
          <div className="contact-links">
            <a
              href="https://www.linkedin.com/in/bajrangi-kumar-jha-48aa4325a/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/jhabajrangi01"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=jhabajrangi2002@gmail.com"
              target="_blank"
              rel="noreferrer"
            >
              Email Me
            </a>
          </div>
        </section>
      </main>
      <a
        href="#home"
        className="back-to-top"
        aria-label="Back to Top"
        title="Back to Top"
      >
        ↑
      </a>
      <footer>
        <p>© 2026 Bajrangi Kumar Jha</p>
      </footer>
    </>
  )
}

export default App