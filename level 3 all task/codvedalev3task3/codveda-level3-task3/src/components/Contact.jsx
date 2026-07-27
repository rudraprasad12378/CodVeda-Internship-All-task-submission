import { motion } from "framer-motion";

function Contact() {
  return (
    <section
      id="contact"
      className="py-5 position-relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg,#020617,#0f172a,#111827)",
      }}
    >
      {/* Background Glow */}
      <div
        style={{
          position: "absolute",
          width: "400px",
          height: "400px",
          background: "#22d3ee",
          filter: "blur(160px)",
          opacity: 0.15,
          top: "-120px",
          left: "-120px",
        }}
      ></div>

      <div
        style={{
          position: "absolute",
          width: "350px",
          height: "350px",
          background: "#6366f1",
          filter: "blur(150px)",
          opacity: 0.15,
          bottom: "-100px",
          right: "-100px",
        }}
      ></div>

      <div className="container position-relative">

        <motion.h2
          className="text-center text-white display-4 fw-bold mb-5"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Let's Build Something Amazing
        </motion.h2>

        <motion.div
          className="row g-0 rounded-4 overflow-hidden shadow-lg"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          {/* Left Side */}

          <div
            className="col-lg-5 p-5 text-white"
            style={{
              background: "linear-gradient(180deg,#06b6d4,#2563eb)",
            }}
          >
            <h3 className="fw-bold mb-4">
              Contact Information
            </h3>

            <p className="mb-5">
              Have a project or idea? We'd love to hear from you.
            </p>

            <div className="mb-4 fs-5">
              <i className="bi bi-geo-alt-fill me-3"></i>
              Bhubaneswar, Odisha
            </div>

            <div className="mb-4 fs-5">
              <i className="bi bi-envelope-fill me-3"></i>
              contact@motionR.com
            </div>

            <div className="mb-5 fs-5">
              <i className="bi bi-telephone-fill me-3"></i>
              +91 98765 43210
            </div>

            <div className="fs-2">

              <motion.i
                whileHover={{ scale: 1.3 }}
                className="bi bi-linkedin me-4"
              ></motion.i>

              <motion.i
                whileHover={{ scale: 1.3 }}
                className="bi bi-github me-4"
              ></motion.i>

              <motion.i
                whileHover={{ scale: 1.3 }}
                className="bi bi-instagram"
              ></motion.i>

            </div>
          </div>

          {/* Right Side */}

          <div
            className="col-lg-7 p-5"
            style={{
              background: "rgba(255,255,255,.05)",
              backdropFilter: "blur(18px)",
            }}
          >

            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="text"
              placeholder="Full Name"
              className="form-control form-control-lg mb-4"
            />

            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="email"
              placeholder="Email Address"
              className="form-control form-control-lg mb-4"
            />

            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="text"
              placeholder="Subject"
              className="form-control form-control-lg mb-4"
            />

            <motion.textarea
              whileFocus={{ scale: 1.02 }}
              rows="6"
              placeholder="Write your message..."
              className="form-control mb-4"
            />

            <motion.button
              className="btn btn-info btn-lg px-5"
              whileHover={{
                scale: 1.05,
                x: 5,
              }}
              whileTap={{
                scale: 0.95,
              }}
            >
              Send Message
              <i className="bi bi-arrow-right ms-2"></i>
            </motion.button>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Contact;