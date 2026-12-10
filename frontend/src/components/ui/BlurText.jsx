import { motion, useInView } from "motion/react";
import { useRef } from "react";

export default function BlurText({
  text = "",
  delay = 120,
  className = "",
  direction = "top",
  blur = 10,
  distance = 35,
  stepDuration = 0.6,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const movement = {
    top: { y: -distance },
    bottom: { y: distance },
    left: { x: -distance },
    right: { x: distance },
  };

  return (
    <p ref={ref} aria-label={text} className={`flex flex-wrap ${className}`}>
      {text.split(" ").map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          aria-hidden="true"
          className="inline-block mr-[0.25em]"
          initial={{
            opacity: 0,
            filter: `blur(${blur}px)`,
            ...movement[direction],
          }}
          animate={
            isInView
              ? {
                  opacity: 1,
                  filter: "blur(0px)",
                  x: 0,
                  y: 0,
                }
              : {}
          }
          transition={{
            duration: stepDuration,
            delay: index * (delay / 1000),
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}
