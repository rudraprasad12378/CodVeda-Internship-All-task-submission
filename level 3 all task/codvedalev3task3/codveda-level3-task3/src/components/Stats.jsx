import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function Counter({ end, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1800;
    const increment = end / (duration / 20);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        start = end;
        clearInterval(timer);
      }

      setCount(Math.floor(start));
    }, 20);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <h1 className="display-3 fw-bold text-info">
      {count}
      {suffix}
    </h1>
  );
}

const stats = [
  { end: 120, suffix: "+", title: "Projects" },
  { end: 50, suffix: "K", title: "Users" },
  { end: 99, suffix: "%", title: "Performance" },
  { end: 24, suffix: "/7", title: "Support" },
];

function Stats() {
  return (
    <section
      id="stats"
      className="py-5"
      style={{
        background: "linear-gradient(135deg,#111827,#020617)",
      }}
    >
      <div className="container">

        <motion.h2
          className="text-center text-white display-4 mb-5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Our Achievements
        </motion.h2>

        <div className="row text-center">

          {stats.map((item, index) => (
            <div className="col-md-3 mb-4" key={index}>

              <motion.div
                className="p-4 rounded-4"
                whileHover={{
                  scale: 1.08,
                  y: -10,
                }}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                style={{
                  background: "rgba(255,255,255,.05)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <Counter end={item.end} suffix={item.suffix} />
                <p className="text-light fs-5">{item.title}</p>
              </motion.div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;