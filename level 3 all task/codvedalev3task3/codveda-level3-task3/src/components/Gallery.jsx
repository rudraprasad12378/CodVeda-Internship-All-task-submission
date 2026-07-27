import { motion } from "framer-motion";

import image1 from "../assets/image1.jpg";
import image2 from "../assets/image2.jpg";
import image3 from "../assets/image3.jpg";
import image4 from "../assets/image4.jpg";
import image5 from "../assets/image5.jpg";
import image6 from "../assets/image6.jpg";

const images = [
  {
    title: "Creative Workspace",
    img: image1,
  },
  {
    title: "Modern Design",
    img: image2,
  },
  {
    title: "Programming",
    img: image3,
  },
  {
    title: "Innovation",
    img: image4,
  },
  {
    title: "Technology",
    img: image5,
  },
  {
    title: "Development",
    img: image6,
  },
];

function Gallery() {
  return (
    <section
      id="gallery"
      className="py-5"
      style={{
        background:
          "linear-gradient(135deg, #020617, #0f172a, #111827)",
      }}
    >
      <div className="container">

        <motion.h2
          className="text-center text-white display-4 fw-bold mb-5"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Interactive Gallery
        </motion.h2>

        <div className="row g-4">

          {images.map((item, index) => (
            <div className="col-lg-4 col-md-6" key={index}>

              <motion.div
                className="position-relative overflow-hidden rounded-4 shadow-lg"
                style={{
                  cursor: "pointer",
                }}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{
                  scale: 1.03,
                }}
              >
                <motion.img
                  src={item.img}
                  alt={item.title}
                  className="img-fluid"
                  style={{
                    width: "100%",
                    height: "300px",
                    objectFit: "cover",
                  }}
                  whileHover={{
                    scale: 1.15,
                  }}
                  transition={{
                    duration: 0.5,
                  }}
                />

                <motion.div
                  className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  style={{
                    background: "rgba(2, 6, 23, 0.65)",
                  }}
                >
                  <motion.h3
                    className="text-white fw-bold text-center px-3"
                    initial={{ y: 30 }}
                    whileHover={{ y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {item.title}
                  </motion.h3>
                </motion.div>

              </motion.div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Gallery;