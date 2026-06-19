import React from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';
import { Link } from 'react-scroll';

// Animated floating dots — replaces react-tsparticles (v2/v3 mismatch)
const ParticleDot = ({ style }) => (
  <span
    className="absolute rounded-full bg-primary-500 animate-pulse"
    style={style}
  />
);

const Hero = () => {
  // Generate deterministic-ish positions for SSR safety
  const dots = [
    { left: '10%', top: '15%', w: 3, dur: '8s', del: '0s', op: 0.35 },
    { left: '25%', top: '70%', w: 2, dur: '6s', del: '1s', op: 0.25 },
    { left: '40%', top: '30%', w: 4, dur: '10s', del: '2s', op: 0.3 },
    { left: '55%', top: '80%', w: 2, dur: '7s', del: '0.5s', op: 0.2 },
    { left: '70%', top: '20%', w: 3, dur: '9s', del: '3s', op: 0.3 },
    { left: '85%', top: '60%', w: 2, dur: '6s', del: '1.5s', op: 0.25 },
    { left: '15%', top: '45%', w: 3, dur: '11s', del: '4s', op: 0.2 },
    { left: '60%', top: '50%', w: 2, dur: '8s', del: '2.5s', op: 0.3 },
    { left: '90%', top: '35%', w: 4, dur: '7s', del: '0s', op: 0.25 },
    { left: '5%', top: '85%', w: 2, dur: '9s', del: '3.5s', op: 0.2 },
    { left: '35%', top: '10%', w: 3, dur: '10s', del: '1s', op: 0.3 },
    { left: '75%', top: '90%', w: 2, dur: '6s', del: '2s', op: 0.25 },
    { left: '50%', top: '5%', w: 3, dur: '8s', del: '4.5s', op: 0.2 },
    { left: '20%', top: '55%', w: 2, dur: '7s', del: '0.5s', op: 0.3 },
    { left: '80%', top: '75%', w: 4, dur: '9s', del: '3s', op: 0.25 },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* CSS Animated Particle Background */}
      <div className="absolute inset-0 z-0">
        {dots.map((d, i) => (
          <ParticleDot
            key={i}
            style={{
              left: d.left,
              top: d.top,
              width: `${d.w}px`,
              height: `${d.w}px`,
              animationDuration: d.dur,
              animationDelay: d.del,
              opacity: d.op,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
        >
          <motion.h2
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.6 }}
            className="text-xl md:text-2xl text-primary-500 font-medium mb-4"
          >
            Hello, World! I am
          </motion.h2>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
          >
            Nitesh Kumar
          </motion.h1>

          <motion.h3
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.6 }}
            className="text-2xl md:text-4xl font-semibold text-slate-600 dark:text-slate-300 mb-8 h-12"
          >
            I'm a{' '}
            <span className="text-gradient">
              <Typewriter
                words={['Computer Science Student', 'Problem Solver', 'Web Developer', 'Tech Innovator']}
                loop={true}
                cursor
                cursorStyle='_'
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span>
          </motion.h3>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400 mb-10 leading-relaxed text-lg"
          >
            I build exceptional and accessible digital experiences for the web.
            Passionate about transforming ideas into elegant, blazing-fast, and scalable applications.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.6 }}
            className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 mb-12"
          >
            <Link
              to="projects"
              smooth={true}
              duration={500}
              className="cursor-pointer px-8 py-3 rounded-full bg-primary-500 hover:bg-primary-600 text-white hover:scale-105 active:scale-95 transition-all font-medium text-lg w-full sm:w-auto text-center shadow-lg hover:shadow-primary-500/25"
            >
              View My Work
            </Link>
            <Link
              to="contact"
              smooth={true}
              duration={500}
              className="cursor-pointer px-8 py-3 rounded-full border-2 border-primary-500 text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:scale-105 active:scale-95 transition-all font-medium text-lg w-full sm:w-auto text-center"
            >
              Contact Me
            </Link>
            <button
              onClick={() => window.open('https://drive.google.com/file/d/1vwMuMzy9gZS81qd9kXyYiSYTraWqgLgy/view?usp=sharing', '_blank')}
              className="cursor-pointer px-8 py-3 rounded-full border-2 border-primary-500 text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:scale-105 active:scale-95 transition-all font-medium text-lg w-full sm:w-auto text-center inline-flex items-center justify-center gap-2"
            >
              <FiDownload size={18} /> CV (V1)
            </button>
            <button
              onClick={() => window.open('https://drive.google.com/file/d/1xw5NegMAHPDUUGrHB3RD-cYlDfFLbIJ1/view?usp=sharing', '_blank')}
              className="cursor-pointer px-8 py-3 rounded-full border-2 border-primary-500 text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:scale-105 active:scale-95 transition-all font-medium text-lg w-full sm:w-auto text-center inline-flex items-center justify-center gap-2"
            >
              <FiDownload size={18} /> CV (V2)
            </button>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 }
            }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-6"
          >
            <SocialIcon href="https://github.com/kumarniteshbth" icon={<FiGithub />} />
            <SocialIcon href="https://www.linkedin.com/in/niteshkumarbth/" icon={<FiLinkedin />} />
            <SocialIcon href="mailto:kumarniteshbth012@gmail.com" icon={<FiMail />} />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <Link to="about" smooth={true} duration={500}>
          <span className="text-sm font-medium text-slate-400 mb-2 block">Scroll Down</span>
          <div className="w-[30px] h-[50px] border-2 border-slate-400 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-3 bg-slate-400 rounded-full"></div>
          </div>
        </Link>
      </motion.div>
    </section>
  );
};

const SocialIcon = ({ href, icon }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ y: -5, scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    className="text-2xl text-slate-500 hover:text-primary-500 transition-colors duration-300"
  >
    {icon}
  </motion.a>
);

export default Hero;
