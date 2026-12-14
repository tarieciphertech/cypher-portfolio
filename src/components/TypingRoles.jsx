import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const roles = [
  "Full-Stack Developer",
  "Business Systems Engineer",
  "Linux & Cloud Administrator",
  "Cybersecurity Practitioner",
];

export default function TypingRoles() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setText(roles[index]);
      return undefined;
    }

    const phrase = roles[index];
    let position = 0;
    let deleting = false;
    let timeout;

    const tick = () => {
      if (!deleting) {
        position += 1;
        setText(phrase.slice(0, position));
        if (position === phrase.length) {
          deleting = true;
          timeout = window.setTimeout(tick, 1450);
          return;
        }
        timeout = window.setTimeout(tick, 58);
        return;
      }

      position -= 1;
      setText(phrase.slice(0, position));
      if (position === 0) {
        setIndex((current) => (current + 1) % roles.length);
        return;
      }
      timeout = window.setTimeout(tick, 28);
    };

    timeout = window.setTimeout(tick, 450);
    return () => window.clearTimeout(timeout);
  }, [index, reduceMotion]);

  return (
    <motion.p
      className="text-cyan-300 font-mono text-lg mt-3 min-h-7"
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45 }}
      aria-label={roles[index]}
    >
      <span className="text-purple-300">&gt; </span>
      {text}
      {!reduceMotion && <span className="typing-caret ml-0.5">_</span>}
    </motion.p>
  );
}
