import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "framer-motion";
import { useRef } from "react";

export function Impact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const metrics = [
    { value: 5, suffix: "+", label: "Apps Shipped to Production" },
    { value: 2, suffix: "+", label: "Years Professional Experience" },
    { value: 500, prefix: "<", suffix: "ms", label: "Real-time Latency Target" },
    { value: 40, suffix: "%", label: "Engagement Boost on SnapJob" },
  ];

  return (
    <section className="py-24 bg-primary/5 border-y border-primary/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12" ref={ref}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="flex flex-col items-center text-center"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-2">
                {metric.prefix}
                {isInView ? (
                  <CountUp end={metric.value} duration={2.5} separator="," />
                ) : (
                  "0"
                )}
                <span className="text-primary">{metric.suffix}</span>
              </div>
              <p className="text-muted-foreground text-sm uppercase tracking-widest font-mono">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
