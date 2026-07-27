import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function ScrollTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {show && (
        <motion.button
          className="btn btn-info rounded-circle"
          style={{
            position: "fixed",
            bottom: "25px",
            right: "25px",
            width: "60px",
            height: "60px",
            zIndex: 999,
          }}
          whileHover={{
            scale: 1.15,
            rotate: 360,
          }}
          whileTap={{
            scale: 0.9,
          }}
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
        >
          <i className="bi bi-arrow-up"></i>
        </motion.button>
      )}
    </>
  );
}

export default ScrollTop;