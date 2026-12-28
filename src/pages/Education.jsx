import { ArrowRight, BookOpen, ClipboardCheck, GraduationCap, Layers3 } from "lucide-react";
import { Link } from "react-router-dom";
import BookShelf from "../components/BookShelf";

const studyAreas = [
  { icon: Layers3, title: "Processing & materials", text: "Polymer science, materials and moulding." },
  { icon: ClipboardCheck, title: "Testing & quality", text: "Testing methods, lab practice and quality." },
  { icon: BookOpen, title: "Study resources", text: "Notes, exam practice and interview preparation." },
];

const Education = () => <main className="interior-page">
  <header className="interior-hero"><div className="page-container"><span className="eyebrow">EDUCATION</span><h1>Learn plastics and polymer technology.</h1><p>Study support for processing, materials and testing.</p><Link className="button button-primary" to="/services/#study-materials">Browse study support <ArrowRight size={16} /></Link></div></header>
  <section className="page-container education-content"><div className="education-audience"><span className="eyebrow">FOR STUDENTS</span><h2>DPT, DPMT, PGD-PPT and engineering.</h2><p>Support for plastics, polymer and allied courses.</p></div><div className="education-grid">{studyAreas.map(({ icon: Icon, title, text }) => <article key={title}><Icon /><h3>{title}</h3><p>{text}</p></article>)}</div><BookShelf /><div className="education-note"><GraduationCap /><div><strong>For preparation and learning</strong><p>Check current syllabi and exam notices with your institution.</p></div></div></section>
</main>;

export default Education;
