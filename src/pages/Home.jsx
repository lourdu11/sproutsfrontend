import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiArrowLeft, FiBookOpen, FiCpu, FiCode, FiUsers, FiAward, FiCheckCircle, FiCalendar, FiClock, FiX, FiMapPin } from 'react-icons/fi';
import { FaRobot, FaBrain, FaChartLine, FaLaptopCode } from 'react-icons/fa';
import api from '../utils/api';
import ImageGallery from '../components/ImageGallery';
import TiltCard from '../components/TiltCard';
import MagneticButton from '../components/MagneticButton';
import './Home.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: (typeof i === 'number' ? i : 0) * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  })
};

const services = [
  { icon: <FaBrain size={28} />, title: 'AI Training Programs', desc: 'Customized workshops and courses for students and professionals.' },
  { icon: <FaRobot size={28} />, title: 'AI Automation', desc: 'Innovative AI solutions to streamline business processes.' },
  { icon: <FaLaptopCode size={28} />, title: 'Product Development', desc: 'Building cutting-edge AI-powered web and mobile applications.' }
];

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

export default function Home() {
  const [company, setCompany] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedClient, setSelectedClient] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [compRes, eventRes] = await Promise.all([
        api.get('/company'),
        api.get('/events')
      ]);
      setCompany(compRes.data);
      setEvents(eventRes.data);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const highlights = company?.highlights || [];
  const clients = company?.clients || [];
  const upcomingWorkshops = events.filter(e => e.computedStatus === 'Upcoming').slice(0, 3);

  const splitTitle = "Learn – Build – Earn Ecosystem".split(" ");

  return (
    <div className="home-page">
      {/* ===== HERO SECTION ===== */}
      <section className="hero-section">
        <div className="container hero-container">
          <motion.div className="hero-content" initial="hidden" animate="visible">
            <motion.span className="badge badge-blue" variants={fadeUp} custom={0}>
              #1 AI Student Workforce Initiative
            </motion.span>
            
            <motion.h1 className="hero-title" variants={staggerContainer}>
              {splitTitle.map((word, i) => (
                <motion.span key={i} variants={wordReveal} style={{ display: 'inline-block', marginRight: '0.25em' }}>
                  {word === "Earn" ? <span className="gradient-text">{word}</span> : word}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p variants={fadeUp} custom={2}>
              Bridging the gap between academic learning and industry needs through emerging technologies and real-world innovation.
            </motion.p>

            <motion.div className="hero-btns" variants={fadeUp} custom={3}>
              <MagneticButton className="btn btn-primary btn-lg" to="/workshops">
                Explore Workshops <FiArrowRight />
              </MagneticButton>
              <MagneticButton className="btn btn-secondary btn-lg" to="/about">
                Learn More
              </MagneticButton>
            </motion.div>

            <motion.div className="hero-stats" variants={fadeUp} custom={4}>
              <div className="stat-item">
                <span className="stat-number">10+</span>
                <span className="stat-label">AI Workshops</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Students Trained</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">Industry Partners</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== ABOUT PREVIEW ===== */}
      <section className="section section-alt">
        <div className="container">
          <div className="about-preview-grid">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="badge badge-blue">Who we are</span>
              <h2 className="section-title" style={{ textAlign: 'left' }}>Scaling AI Education for the <span className="gradient-text">Next Generation</span></h2>
              <p style={{ color: 'var(--subtext)', lineHeight: 1.8, marginBottom: 24 }}>
                Sprouts Edutech and IT Services is an MSME-registered initiative focused on making AI education affordable and practical. 
                We build a "Learn–Build–Earn" ecosystem where students gain industry-ready skills and work on real-world projects.
              </p>
              <Link to="/about" className="btn btn-outline">Read Our Full Story <FiArrowRight /></Link>
            </motion.div>
            
            <motion.div className="about-preview-img-wrap" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <TiltCard className="preview-card card glass">
                <div className="preview-icon"><FiCheckCircle size={32} /></div>
                <h3>MSME Registered</h3>
                <p>Officially accredited education and IT services provider.</p>
              </TiltCard>
              <TiltCard className="preview-card card glass" style={{ marginTop: 24, marginLeft: 32 }}>
                <div className="preview-icon"><FiAward size={32} /></div>
                <h3>Award Winning</h3>
                <p>Recognized for excellence in AI training and entrepreneurship.</p>
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES PREVIEW ===== */}
      <section className="section">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="section-title">Our <span className="gradient-text">Core Services</span></h2>
            <p className="section-subtitle">Bridging the technology gap with comprehensive AI solutions</p>
          </motion.div>
          <div className="grid-3">
            {services.map((s, i) => (
              <TiltCard key={s.title}>
                <motion.div 
                  className="card service-card-home"
                  variants={fadeUp} 
                  initial="hidden" 
                  whileInView="visible" 
                  viewport={{ once: true }} 
                  custom={i}
                >
                  <div className="service-icon-home">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </motion.div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ===== UPCOMING WORKSHOPS PREVIEW ===== */}
      {upcomingWorkshops.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="section-title">Upcoming <span className="gradient-text">Workshops</span></h2>
              <p className="section-subtitle">Don't miss out on our latest AI and tech training sessions</p>
            </motion.div>
            <div className="grid-3">
              {upcomingWorkshops.map((event, i) => (
                <TiltCard key={event._id}>
                  <motion.div 
                    className="card event-card-preview"
                    variants={fadeUp} 
                    initial="hidden" 
                    whileInView="visible" 
                    viewport={{ once: true }} 
                    custom={i}
                  >
                    <div className="event-preview-icon">
                      {event.title.toLowerCase().includes('ai') ? <FaBrain /> : <FiCpu />}
                    </div>
                    <h3>{event.title}</h3>
                    <div className="event-preview-meta">
                      <span><FiCalendar /> {new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                      <span><FiClock /> {event.duration}</span>
                    </div>
                    <MagneticButton className="btn btn-secondary btn-sm" to={`/workshops/${event._id}`} style={{ marginTop: '16px', width: '100%' }}>
                      View Details
                    </MagneticButton>
                  </motion.div>
                </TiltCard>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <Link to="/workshops" className="btn btn-outline">View All Workshops <FiArrowRight /></Link>
            </div>
          </div>
        </section>
      )}

      {/* ===== HIGHLIGHTS ===== */}
      <section className="section section-alt">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="section-title">Featured <span className="gradient-text">Highlights</span></h2>
            <p className="section-subtitle">Our achievements and contributions across Tamil Nadu</p>
          </motion.div>
          <div className="highlights-grid">
            {(highlights.length > 0 ? highlights : [
              { title: 'Best Entrepreneur Award', desc: 'Recognized by Startup TN' },
              { title: 'Workshop at Hope Worldwide', desc: 'Social impact through AI education' },
              { title: 'Guest Lecture at Saranathan', desc: 'Industry insights for engineering students' },
              { title: 'AI Tech Podcast', desc: 'Featured on MS University Radio' },
            ]).map((h, i) => {
              let icon = <FiAward />;
              const title = h.title.toLowerCase();
              if (title.includes('workshop') || title.includes('lecture')) icon = <FiBookOpen />;
              if (title.includes('hackathon') || title.includes('tech')) icon = <FiCpu />;
              if (title.includes('podcast') || title.includes('radio')) icon = <FaChartLine />;

              const getImageUrl = (url) => {
                if (!url) return '';
                if (url.startsWith('http')) return url;
                return `${api.defaults.baseURL.replace('/api', '')}${url}`;
              };

              return (
                <motion.div
                  key={h._id || i}
                  className="highlight-card glass"
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  whileHover={{ y: -4 }}
                >
                    <div className="highlight-img">
                      <ImageGallery images={h.images && h.images.length > 0 ? h.images : (h.image ? [h.image] : [])} />
                    </div>
                  <div className="highlight-content">
                    <div className="highlight-icon">{icon}</div>
                    <div>
                      <h4>{h.title}</h4>
                      <p>{h.description || h.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/achievements" className="btn btn-outline">Explore All Achievements <FiArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* ===== CLIENTS ===== */}
      <section className="section">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="section-title">Our <span className="gradient-text">Clients</span></h2>
            <p className="section-subtitle">Trusted by innovative companies</p>
          </motion.div>
          <div className="clients-row">
            {(clients.length > 0 ? clients : [
              { name: 'Roriri Softwares', location: 'Tirunelveli' },
              { name: 'Learnix Thrive', location: 'Bangalore' },
            ]).map((c, i) => (
              <motion.div 
                key={c._id || i} 
                className="client-card card glass" 
                whileHover={{ y: -10 }} 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: i * 0.1 }}
                onClick={() => setSelectedClient(c)}
                style={{ cursor: 'pointer' }}
              >
                <div className="client-logo-wrap">
                  {c.logo ? (
                    <img src={c.logo} alt={c.name} />
                  ) : (
                    <div className="client-logo-placeholder">{c.name.charAt(0)}</div>
                  )}
                </div>
                <h3>{c.name}</h3>
                <p>{c.location}</p>
                {c.description && (
                  <button className="btn-text" style={{ marginTop: 12, fontSize: '0.8rem', color: 'var(--soft-blue)', fontWeight: 600 }}>
                    View Case Study <FiArrowRight size={12} />
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CLIENT DETAIL MODAL ===== */}
      <AnimatePresence>
        {selectedClient && (
          <div className="modal-overlay" onClick={() => setSelectedClient(null)}>
            <motion.div 
              className="modal-card client-detail-modal card glass"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setSelectedClient(null)}><FiX /></button>
              
              <div className="client-detail-header">
                <div className="client-logo-large">
                  {selectedClient.logo ? (
                    <img src={selectedClient.logo} alt={selectedClient.name} />
                  ) : (
                    <div className="client-logo-placeholder">{selectedClient.name.charAt(0)}</div>
                  )}
                </div>
                <div>
                  <h2>{selectedClient.name}</h2>
                  <p className="client-location"><FiMapPin /> {selectedClient.location}</p>
                </div>
              </div>

              <div className="client-detail-body">
                <h3>About the Collaboration</h3>
                <p>{selectedClient.description || "We have established a successful partnership focused on technology innovation and student empowerment."}</p>
              </div>
              
              <div className="client-detail-footer">
                <MagneticButton className="btn btn-secondary" onClick={() => setSelectedClient(null)}>Close</MagneticButton>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ===== CTA ===== */}
      <section className="section cta-section">
        <div className="container">
          <motion.div className="cta-card card blue-gradient" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <h2>Ready to Start Your <span className="text-white">AI Journey?</span></h2>
            <p>Join our upcoming workshops or collaborate with us on industry projects.</p>
            <div className="cta-btns">
              <MagneticButton className="btn btn-white" to="/workshops">
                View Workshops
              </MagneticButton>
              <MagneticButton className="btn btn-secondary" to="/contact">
                Contact Us
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
