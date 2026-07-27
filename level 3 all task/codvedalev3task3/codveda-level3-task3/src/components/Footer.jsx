function Footer() {
  return (
    <footer
      className="text-center text-light py-5"
      style={{
        background: "#020617",
      }}
    >
      <div className="container">

        <h3 className="fw-bold text-info">
          MotionR
        </h3>

        <p className="text-secondary">
          Advanced Animation Project using React,
          Bootstrap and Framer Motion.
        </p>

        <div className="fs-3">

          <i className="bi bi-github mx-3"></i>

          <i className="bi bi-linkedin mx-3"></i>

          <i className="bi bi-instagram mx-3"></i>

          <i className="bi bi-twitter-x mx-3"></i>

        </div>

        <hr className="my-4" />

        <small className="text-secondary">
          © 2026 MotionR • Designed by Rudra Prasad Nayak
        </small>

      </div>
    </footer>
  );
}

export default Footer;