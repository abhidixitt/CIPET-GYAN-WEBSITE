import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, Check, GraduationCap, Handshake, MessageSquareText, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import industryHero from "../assets/plastic industry.jfif";
import { industries, services } from "../data/siteContent";
import PlatformShowcase from "../components/PlatformShowcase";
import BookShelf from "../components/BookShelf";

const AppComingSoonNotice = () => {
  const { search } = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setIsVisible(new URLSearchParams(search).get("app") === "coming-soon");
    });
    return () => window.cancelAnimationFrame(frame);
  }, [search]);

  return isVisible ? <div className="page-container"><p className="app-coming-soon" role="status">The CIPET GYAN app will be available soon. Please check back later.</p></div> : null;
};

const Home = () => (
  <main>
    <section className="industrial-hero" id="home">
      <img className="industrial-hero-photo" src={industryHero} alt="Plastics and polymer manufacturing floor" />
      <div className="industrial-hero-shade" />
      <div className="page-container industrial-hero-content">
        <span className="hero-kicker"><span /> Independent. Industry focused. Practical.</span>
        <h1>Knowledge and opportunity for the plastics industry.</h1>
        <p>Learning, career support and technical guidance for plastics and polymer.</p>
        <div className="hero-actions">
          <Link className="button button-primary" to="/services/">Explore our services <ArrowRight size={17} /></Link>
          <Link className="button button-ghost" to="/careers/">Find job opportunities <ArrowUpRight size={16} /></Link>
          <Link className="button button-ghost" to="/education/#books"><BookOpen size={17} /> Buy eBooks &amp; PDFs</Link>
        </div>
        <a className="hero-scroll" href="#about"><ArrowDown size={16} /> Discover CIPET GYAN</a>
      </div>
      <div className="hero-caption">Technical Knowledge <i /> Career Support <i /> Industrial Consultancy</div>
    </section>

    <AppComingSoonNotice />

    <div className="independence-note"><div className="page-container"><ShieldCheck size={18} aria-hidden="true" /><p><strong>Independent platform:</strong> CIPET GYAN is not an official CIPET branch, government organisation or authorised affiliate unless confirmed through written authorisation.</p><Link to="/disclaimer/">Read disclaimer</Link></div></div>

    <section className="section-pad about-intro" id="about">
      <div className="page-container split-intro">
        <div><span className="eyebrow">ABOUT CIPET GYAN</span><h2>Connecting technical learning with industry needs.</h2></div>
        <div><p>Independent learning, career and industry support for plastics and polymer.</p><Link className="text-action" to="/about/">About CIPET GYAN <ArrowRight size={16} /></Link></div>
      </div>
      <div className="page-container about-domain-band" aria-label="Materials, processes and people"><span>Materials</span><i /><span>Processes</span><i /><span>People</span></div>
      <div className="page-container value-cards">
        <article><span className="value-icon"><GraduationCap /></span><strong>For learners</strong><p>Technical learning, study material and career guidance.</p></article>
        <article><span className="value-icon"><BriefcaseBusiness /></span><strong>For professionals</strong><p>Industry opportunities and profile development support.</p></article>
        <article><span className="value-icon"><Handshake /></span><strong>For organisations</strong><p>Recruitment coordination and technical guidance.</p></article>
      </div>
    </section>

    <section className="section-pad services-preview" id="services">
      <div className="page-container">
        <div className="section-title-row"><div><span className="eyebrow">WHAT WE DO</span><h2>Support for learning, careers and industry.</h2></div><Link className="text-action" to="/services/">All services <ArrowRight size={16} /></Link></div>
        <div className="service-card-grid home-service-grid">{services.map((service) => <Link className="service-card home-service-card" to={`/services/#${service.slug}`} key={service.slug}>
          {service.image ? <img src={service.image} alt={service.alt} loading="lazy" /> : <span className="service-card-placeholder"><Check /></span>}
          <div className="service-card-body"><span className="service-number">{service.number} / SERVICE</span><h3>{service.title}</h3><p>{service.summary}</p><span className="service-card-link">Learn more <ArrowUpRight size={15} /></span></div>
        </Link>)}</div>
      </div>
    </section>

    <section className="section-pad industries-section" id="industries">
      <div className="page-container"><div className="section-heading-centered"><span className="eyebrow">INDUSTRIES WE SUPPORT</span><h2>Plastics, polymer and allied sectors.</h2><p>Industry-focused knowledge and support.</p></div>
        <div className="industry-grid">{industries.map((item) => <article className="industry-card" key={item.title}><img src={item.image} alt={item.alt} loading="lazy" /><div><h3>{item.title}</h3></div></article>)}</div>
      </div>
    </section>

    <section className="career-band" id="careers">
      <div className="page-container career-band-inner"><div><span className="eyebrow">CAREERS</span><h2>Find plastics and polymer roles.</h2><p>Job updates and candidate support.</p></div><div className="career-actions"><Link className="button button-light" to="/careers/">Explore careers <ArrowRight size={16} /></Link><Link className="button button-outline-light" to="/contact/?type=candidate">Submit your resume</Link><a className="career-whatsapp" href="https://whatsapp.com/channel/0029Vamhez14inotQigdgn2C" target="_blank" rel="noreferrer">Follow job updates <ArrowUpRight size={15} /></a></div></div>
    </section>

    <section className="section-pad learning-section" id="education">
      <div className="page-container learning-grid"><div><span className="eyebrow">EDUCATION</span><h2>Build plastics and polymer knowledge.</h2><p>Study notes, exam practice and course guidance.</p><Link className="button button-primary" to="/education/">Explore education <ArrowRight size={16} /></Link></div><div className="learning-tiles"><article><BookOpen /><strong>Technical notes</strong><span>Processing and testing</span></article><article><GraduationCap /><strong>Course guidance</strong><span>Diploma and degree</span></article><article><ShieldCheck /><strong>Industry readiness</strong><span>Interviews and practice</span></article></div></div>
      <div className="page-container"><BookShelf compact /></div>
    </section>

    <PlatformShowcase />

    <section className="contact-band" id="contact"><div className="page-container contact-band-inner"><div><span className="eyebrow">CONTACT</span><h2>Need support?</h2><p>Tell us how we can help.</p></div><Link className="button button-primary" to="/contact/">Send an enquiry <ArrowRight size={16} /></Link></div></section>
    <Link className="floating-enquiry-button" to="/contact/" aria-label="Open enquiry form"><MessageSquareText size={18} aria-hidden="true" /><span>Enquiry</span></Link>
  </main>
);

export default Home;
