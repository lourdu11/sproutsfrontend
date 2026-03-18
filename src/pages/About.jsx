import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiTarget, FiEye } from 'react-icons/fi';
import { FaChartLine, FaBrain, FaLaptopCode, FaUsers, FaRocket } from 'react-icons/fa';
import api from '../utils/api';
import TiltCard from '../components/TiltCard';
import './About.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: (typeof i === 'number' ? i : 0) * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  })
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const wordReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const whyChoose = [
  { title: 'From Learning to Earning', desc: 'We help students turn AI skills into real income opportunities.', icon: <FaChartLine /> },
  { title: 'Real Industry Exposure', desc: 'Work on practical AI projects used by businesses.', icon: <FaBrain /> },
  { title: 'Future-Ready Skills', desc: 'Training in cutting-edge AI, automation, and data technologies.', icon: <FaRocket /> },
  { title: 'Innovation-Driven Approach', desc: 'Encouraging students to build products and startups.', icon: <FaLaptopCode /> },
  { title: 'Strong AI Ecosystem', desc: 'Connecting students, colleges, and businesses through one platform.', icon: <FaUsers /> },
];

export default function About() {
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchCompany();
  }, []);

  const fetchCompany = async () => {
    try {
      const res = await api.get('/company');
      setCompany(res.data);
    } catch (err) {
      console.error('Error fetching company data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="about-page">
        <section className="section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="loader">Loading About Us...</div>
        </section>
      </div>
    );
  }

  const { about, vision, mission } = company || {};
  const splitTitle = "Empowering Students with AI & Innovation".split(" ");

  return (
    <div className="about-page">
      <section className="page-hero section-alt">
        <div className="container">
          <motion.span className="badge badge-blue" variants={fadeUp} initial="hidden" animate="visible" custom={0}>About Us</motion.span>
          
          <motion.h1 className="section-title" variants={staggerContainer} initial="hidden" animate="visible">
            {splitTitle.map((word, i) => (
              <motion.span key={i} variants={wordReveal} style={{ display: 'inline-block', marginRight: '0.25em' }}>
                {(word === "AI" || word === "&" || word === "Innovation") ? <span className="gradient-text">{word}</span> : word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p className="section-subtitle" variants={fadeUp} initial="hidden" animate="visible" custom={2}>
            An MSME-registered EdTech and IT services initiative focused on emerging technologies
          </motion.p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div className="about-full-content" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            {about ? about.split('\n').map((p, i) => <p key={i}>{p}</p>) : (
              <>
                <p>MSME-registered EdTech and IT services initiative focused on emerging technologies such as Artificial Intelligence, Data Science, Machine Learning, Deep Learning, and Core Python. Through regular workshops and training programs, including collaborations under initiatives like Naan Mudhalvan, my goal is to make AI education affordable and practical for students.</p>
                <p>My vision is to build a “Learn–Build–Earn” ecosystem where college students are trained in advanced technologies, work on real-time industry projects, and gain freelancing opportunities while still studying. By integrating EdTech with IT services, I aim to create a student-driven innovation lab that provides cost-effective AI and automation solutions to startups and SMEs.</p>
                <p>This model simultaneously gives deserving young minds exposure to real work culture, helping them avoid the challenges and exploitation many students face when entering the tech industry. This scalable model empowers students with skills, income opportunities, and industry readiness while supporting businesses with accessible technology solutions.</p>
              </>
            )}
          </motion.div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="vision-mission-grid">
            <TiltCard>
              <motion.div className="vm-card card" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div className="vm-icon"><FiEye size={28} /></div>
                <h3>Our Vision</h3>
                <p>{vision || 'To build the largest AI workforce community in Tamil Nadu by empowering students with practical AI skills, real-world experience, and opportunities to innovate.'}</p>
              </motion.div>
            </TiltCard>
            <TiltCard>
              <motion.div className="vm-card card" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div className="vm-icon"><FiTarget size={28} /></div>
                <h3>Our Mission</h3>
                <p>{mission || 'To bridge the gap between academic learning and industry needs by providing affordable AI education, hands-on projects, and freelance incubation programs.'}</p>
              </motion.div>
            </TiltCard>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="section-title">Why Choose <span className="gradient-text">Sprouts</span></h2>
            <p className="section-subtitle">What sets us apart in AI education and IT services</p>
          </motion.div>
          <div className="grid-3">
            {whyChoose.map((item, i) => (
              <TiltCard key={item.title}>
                <motion.div
                  className="card why-card-about"
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                >
                  <div className="why-about-icon">{item.icon}</div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </motion.div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
