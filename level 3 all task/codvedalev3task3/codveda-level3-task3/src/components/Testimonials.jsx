import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "UI/UX Designer",
    image: "https://i.pravatar.cc/150?img=32",
    review:
      "The animations are incredibly smooth. This project demonstrates excellent attention to detail and modern UI design.",
  },
  {
    name: "David Smith",
    role: "Frontend Developer",
    image: "https://i.pravatar.cc/150?img=15",
    review:
      "Beautiful use of Framer Motion. The transitions feel natural and the overall experience is very professional.",
  },
  {
    name: "Emily Brown",
    role: "Product Manager",
    image: "https://i.pravatar.cc/150?img=47",
    review:
      "Responsive, elegant, and interactive. Exactly the type of landing page users enjoy exploring.",
  },
];

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-5"
      style={{
        background:
          "linear-gradient(135deg,#111827,#0f172a,#020617)",
      }}
    >
      <div className="container">

        <motion.h2
          className="text-center text-white display-4 fw-bold mb-5"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          What People Say
        </motion.h2>

        <div className="row g-4">

          {testimonials.map((item, index) => (

            <div className="col-lg-4" key={index}>

              <motion.div
                className="p-4 rounded-4 h-100"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.2,
                  duration: 0.7,
                }}
                whileHover={{
                  y: -12,
                  scale: 1.03,
                  boxShadow:
                    "0 20px 40px rgba(34,211,238,.25)",
                }}
                style={{
                  background: "rgba(255,255,255,.06)",
                  backdropFilter: "blur(15px)",
                  border: "1px solid rgba(255,255,255,.08)",
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="rounded-circle mb-3"
                  width="90"
                  height="90"
                />

                <h4 className="text-white">
                  {item.name}
                </h4>

                <p className="text-info mb-3">
                  {item.role}
                </p>

                <div className="mb-3">

                  {[1,2,3,4,5].map((star)=>(

                    <motion.i
                      key={star}
                      className="bi bi-star-fill text-warning me-1"
                      whileHover={{
                        scale:1.4,
                        rotate:15
                      }}
                    ></motion.i>

                  ))}

                </div>

                <p
                  style={{
                    color:"#CBD5E1",
                    lineHeight:"1.8"
                  }}
                >
                  "{item.review}"
                </p>

              </motion.div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;