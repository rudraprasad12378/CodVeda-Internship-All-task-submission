import { motion } from "framer-motion";
import hero from "../assets/hero.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="bg-dark text-white d-flex align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div className="container">
        <div className="row align-items-center">

          {/* Left Content */}
          <div className="col-lg-6">

            <motion.h1
              className="display-2 fw-bold"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              Build Amazing
              <br />
              <span className="text-info">Animations</span>
            </motion.h1>

            <motion.p
              className="lead my-4"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Experience beautiful scroll effects, hover animations,
              smooth transitions, and interactive user interfaces using
              React and Framer Motion.
            </motion.p>

            <motion.button
              className="btn btn-info btn-lg px-4 py-2"
              whileHover={{
                scale: 1.08,
                boxShadow: "0 0 25px rgba(13,202,240,0.6)",
              }}
              whileTap={{
                scale: 0.95,
              }}
            >
              Get Started
            </motion.button>

          </div>

          {/* Right Image */}
          <div className="col-lg-6 text-center mt-5 mt-lg-0">

            <motion.img
              src={hero}
              alt="Hero Illustration"
              className="img-fluid rounded-4 shadow-lg"
              style={{
                maxWidth: "90%",
                borderRadius: "20px",
              }}
              initial={{ opacity: 0, x: 100, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{
                duration: 1,
                delay: 0.5,
              }}
              whileHover={{
                scale: 1.05,
                rotate: 2,
              }}
            />

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;