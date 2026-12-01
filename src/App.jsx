import { useState } from 'react'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header>
        <h1>Bajrangi Kumar Jha</h1>

        <button
          className="hamburger-menu"
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

        <nav
          id="primary-navigation"
          className={`nav-menu ${isMenuOpen ? 'active' : ''}`}
          aria-label="Main navigation"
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

      <main id="main-content">

        <section id="home" className="hero-section">
          <div className="hero-layout">

            <div className="hero-content">
              <p className="hero-intro">Hello, I'm</p>

              <h2>Bajrangi Kumar Jha</h2>

              <h3>Aspiring Data Analyst | Power BI Developer</h3>

              <p>
                I work with SQL, Python, Excel, and Power BI to explore data,
                discover insights, and create dashboards that support
                better decision-making.
              </p>
              <div className="hero-skills">
                <span>SQL</span>
                <span>Python</span>
                <span>Microsoft Excel</span>
                <span>Power BI</span>
              </div>
              <div className="hero-buttons">
                <a href="#projects" className="primary-btn">
                  View My Projects
                </a>

                <a href="#contact" className="secondary-btn">
                  Contact Me
                </a>
              </div>
            </div>

            <div className="profile-photo">
              <img
                src="/profile.jpg"
                alt="Bajrangi Kumar Jha - Data Analyst"
              />
            </div>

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
          <div className="about-highlights">

            <div className="about-highlight">
              <h3>MCA</h3>
              <p>7.5/10 CGPA</p>
            </div>

            <div className="about-highlight">
              <h3>BCA</h3>
              <p>8.00/10 CGPA</p>
            </div>

            <div className="about-highlight">
              <h3>2 Projects</h3>
              <p>Data Analytics Portfolio</p>
            </div>

            <div className="about-highlight">
              <h3>Core Skills</h3>
              <p>SQL, Python, Excel & Power BI</p>
            </div>

          </div>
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

            <div className="case-study">
              <h4>Project Case Study</h4>

              <div className="case-study-block">
                <h5>Business Objective</h5>
                <p>
                  To analyze retail business performance by understanding
                  customer behavior, regional revenue, product sales,
                  order trends, and profitability.
                </p>
              </div>

              <div className="case-study-block">
                <h5>Analysis Performed</h5>
                <ul>
                  <li>Customer behavior and lifetime value analysis.</li>
                  <li>State-wise and city-wise revenue analysis.</li>
                  <li>Brand and product performance analysis.</li>
                  <li>Order trends and category performance analysis.</li>
                </ul>
              </div>

              <div className="case-study-block">
                <h5>Data Analysis Workflow</h5>

                <ol className="workflow-list">
                  <li>
                    <strong>Data Preparation:</strong>{' '}
                    Reviewed and prepared retail data for analysis.
                  </li>

                  <li>
                    <strong>Database Design:</strong>{' '}
                    Organized Customer, Order, Order Item and Product tables.
                  </li>

                  <li>
                    <strong>SQL Analysis:</strong>{' '}
                    Analyzed customer, order, product and regional sales data.
                  </li>

                  <li>
                    <strong>Python Analysis:</strong>{' '}
                    Used Python as part of the data analysis workflow.
                  </li>

                  <li>
                    <strong>Power BI Visualization:</strong>{' '}
                    Developed four dashboard sections to present business insights.
                  </li>
                </ol>
              </div>

              <div className="case-study-block">
                <h5>Key Dashboard KPIs</h5>

                <div className="case-study-kpis">
                  <div>
                    <strong>₹1,082.80M</strong>
                    <span>Total Revenue</span>
                  </div>

                  <div>
                    <strong>₹310.38M</strong>
                    <span>Total Profit</span>
                  </div>

                  <div>
                    <strong>10K</strong>
                    <span>Customers</span>
                  </div>

                  <div>
                    <strong>50K</strong>
                    <span>Orders</span>
                  </div>
                </div>
              </div>

              <div className="case-study-block">
                <h5>Business Value</h5>
                <p>
                  The dashboard helps business users compare regional
                  performance, understand customer segments, identify
                  product trends, and monitor important sales KPIs
                  for better decision-making.
                </p>
              </div>
            </div>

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


            <div className="case-study">
              <h4>Project Case Study</h4>

              <div className="case-study-block">
                <h5>Business Objective</h5>
                <p>
                  To analyze sales performance, profitability, product
                  performance, customer orders, and sales trends to
                  support data-driven business decisions.
                </p>
              </div>

              <div className="case-study-block">
                <h5>Analysis Performed</h5>
                <ul>
                  <li>City-wise sales and geographical performance analysis.</li>
                  <li>Sales, profit and quantity comparison.</li>
                  <li>Top and bottom 5 product performance analysis.</li>
                  <li>Promotion-wise average discount analysis.</li>
                  <li>Sales trends across the 2020–2024 period.</li>
                </ul>
              </div>

              <div className="case-study-block">
                <h5>Key Dashboard KPIs</h5>

                <div className="case-study-kpis">
                  <div>
                    <strong>122M</strong>
                    <span>Total Sales</span>
                  </div>

                  <div>
                    <strong>12.2M</strong>
                    <span>Total Profit</span>
                  </div>

                  <div>
                    <strong>7.1K</strong>
                    <span>Quantity Sold</span>
                  </div>

                  <div>
                    <strong>3.51K</strong>
                    <span>Number of Orders</span>
                  </div>
                </div>
              </div>

              <div className="case-study-block">
                <h5>Business Value</h5>
                <p>
                  The dashboard helps users monitor sales and profit
                  performance, compare product results, understand
                  city-wise sales distribution, and evaluate promotion
                  discounts for better business decision-making.
                </p>
              </div>
            </div>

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

          <form
            className="contact-form"
            onSubmit={(event) => {
              event.preventDefault()

              const formData = new FormData(event.currentTarget)

              const name = formData.get('name')
              const email = formData.get('email')
              const subject = formData.get('subject')
              const message = formData.get('message')

              const body = `Name: ${name}
Email: ${email}

Message:
${message}`

              const gmailUrl =
                `https://mail.google.com/mail/?view=cm&fs=1&to=jhabajrangi2002@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

              window.open(gmailUrl, '_blank', 'noopener,noreferrer')
            }}
          >
            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                type="text"
                id="contact-name"
                name="name"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Your Email</label>
              <input
                type="email"
                id="contact-email"
                name="email"
                placeholder="Enter your email address"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                placeholder="Enter message subject"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Write your message..."
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-submit">
              Send Message
            </button>
          </form>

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