import "../styles/About.css";

function About() {
  return (
    <section className="about">

      <h1>About TechNova</h1>

      <p className="about-text">
        TechNova develops innovative web applications using modern
        technologies like React, JavaScript, and cloud solutions.
      </p>

      <div className="cards">

        <div className="card">
          <h2>🚀 Innovation</h2>
          <p>Creating fast and modern web applications.</p>
        </div>

        <div className="card">
          <h2>💻 Technology</h2>
          <p>Using React, JavaScript and modern UI design.</p>
        </div>

        <div className="card">
          <h2>🤝 Support</h2>
          <p>Helping businesses grow with digital solutions.</p>
        </div>

      </div>

    </section>
  );
}

export default About;