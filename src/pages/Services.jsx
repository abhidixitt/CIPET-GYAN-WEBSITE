import { ArrowRight, ArrowUpRight, BookOpen, Check, CircleHelp } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../data/siteContent";

const Services = () => <main className="interior-page">
  <header className="interior-hero"><div className="page-container"><span className="eyebrow">OUR SERVICES</span><h1>Practical support for plastics and polymer.</h1><p>Learning, careers, recruitment and technical guidance.</p><Link className="button button-primary" to="/contact/">Discuss your needs <ArrowRight size={16} /></Link></div></header>
  <section className="page-container detail-services">{services.map((service) => <article className="detail-service" id={service.slug} key={service.slug}>
    <div className="detail-service-visual">{service.image ? <img src={service.image} alt={service.alt} loading="lazy" /> : <span className="detail-placeholder"><CircleHelp size={42} /></span>}<span className="detail-service-index">{service.number}</span></div>
    <div className="detail-service-content"><h2>{service.title}</h2><p className="detail-service-summary">{service.summary}</p><p className="detail-audience"><strong>For:</strong> {service.audience}</p>
      <details className="service-more"><summary>See what is included</summary><div><ul className="check-list">{service.items.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul>{service.roles && <><h3>Example roles</h3><ul className="check-list compact-list">{service.roles.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul></>}{service.industries && <><h3>Industries</h3><div className="tag-list">{service.industries.map((item) => <span key={item}>{item}</span>)}</div></>}</div></details>
      <Link className="text-action" to={`/contact/?service=${service.slug}`}>{service.cta} <ArrowUpRight size={16} /></Link>
      {service.browseHref && <Link className="button button-primary service-browse-button" to={service.browseHref}><BookOpen size={16} />{service.browseCta}</Link>}
    </div>
  </article>)}</section>
  <section className="closing-cta"><div className="page-container closing-cta-inner"><div><span className="eyebrow">LET’S CONNECT</span><h2>Need support?</h2><p>Send us an enquiry and we’ll guide you.</p></div><Link className="button button-light" to="/contact/">Contact us <ArrowRight size={16} /></Link></div></section>
</main>;

export default Services;
