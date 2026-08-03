import { motion, useScroll } from 'framer-motion'

export default function GoldThread() {
  const { scrollYProgress } = useScroll()
  return (
    <div className="thread-rail" aria-hidden="true">
      <div className="thread-track" />
      <motion.div className="thread-fill" style={{ scaleY: scrollYProgress }} />
    </div>
  )
}
