import { motion } from "framer-motion";

const features = [
  {
    icon: "bi-lightning-charge-fill",
    title: "Lightning Fast",
    description:
      "High-performance animations optimized for smooth user experience.",
  },
  {
    icon: "bi-phone-fill",
    title: "Responsive",
    description:
      "Beautiful layouts that adapt perfectly across every device.",
  },
  {
    icon: "bi-stars",
    title: "Modern UI",
    description:
      "Elegant interfaces powered by Framer Motion and Bootstrap.",
  },
  {
    icon: "bi-code-slash",
    title: "Clean Code",
    description:
      "Reusable components following modern React development practices.",
  },
];

function Features() {
  return (
    <section
      id="features"
      className="py-5 position-relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg,#0f172a,#111827,#1e293b)",
      }}
    >
      {/* Decorative Background Blobs */}
      <div
        style={{
          position: "absolute",
          width: "350px",
          height: "350px",
          background: "#0dcaf0",
          filter: "blur(140px)",
          opacity: 0.15,
          top: "-80px",
          left: "-80px",
        }}
      ></div>

      <div
        style={{
          position: "absolute",
          width: "300px",
          height: "300px",
          background: "#4f46e5",
          filter: "blur(130px)",
          opacity: 0.15,
          bottom: "-100px",
          right: "-80px",
        }}
      ></div>

      <div className="container position-relative">

        <motion.h2
          className="text-center text-white display-4 fw-bold mb-5"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Why Choose MotionR?
        </motion.h2>

        <div className="row g-4">

          {features.map((feature, index) => (
            <div className="col-lg-3 col-md-6" key={index}>

              <motion.div
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -15,
                  scale: 1.05,
                  boxShadow: "0 20px 45px rgba(13,202,240,.35)",
                }}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(18px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "20px",
                  padding: "35px",
                  textAlign: "center",
                  height: "100%",
                  transition: ".3s",
                }}
              >
                <motion.div
                  whileHover={{
                    rotate: 360,
                    scale: 1.2,
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <i
                    className={feature.icon}
                    style={{
                      fontSize: "3.5rem",
                      color: "#22d3ee",
                    }}
                  ></i>
                </motion.div>

                <h4 className="text-white mt-4">
                  {feature.title}
                </h4>

                <p
                  className="mt-3"
                  style={{
                    color: "#cbd5e1",
                  }}
                >
                  {feature.description}
                </p>

              </motion.div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;