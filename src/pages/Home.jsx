import { motion } from 'framer-motion';

function Home() {
  return (
    <section className="hero">
      <motion.div
        className="hero-content container"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2>Hello, I'm Melanie Kenton</h2>
        <p>
          I’m a Digital Media student passionate about UX design, front-end development,
          and digital marketing. I enjoy creating thoughtful digital experiences that
          blend creativity and strategy.
        </p>
        <a
          href="https://readymag.website/u477030441/6110648/"
          target="_blank"
          rel="noreferrer"
          className="btn"
        >
          View Full Portfolio
        </a>
      </motion.div>
    </section>
  );
}

export default Home;