import { motion } from "framer-motion";

function Navbar() {
  return (
    <motion.nav
      className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <div className="container">

        <motion.a
          className="navbar-brand fw-bold fs-3"
          href="#"
          whileHover={{ scale: 1.1 }}
        >
          MotionR
        </motion.a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav ms-auto">

            {["Home", "Features", "Stats", "Gallery", "Contact"].map(
              (item, index) => (
                <motion.li
                  className="nav-item"
                  key={item}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                >
                  <motion.a
                    href={`#${item.toLowerCase()}`}
                    className="nav-link"
                    whileHover={{
                      scale: 1.1,
                      color: "#0dcaf0",
                    }}
                  >
                    {item}
                  </motion.a>
                </motion.li>
              )
            )}

          </ul>

        </div>
      </div>
    </motion.nav>
  );
}

export default Navbar;