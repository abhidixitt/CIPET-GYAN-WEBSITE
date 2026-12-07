import { Link } from "react-router-dom";

const Disclaimer = () => <main className="legal-page page-container">
  <header className="legal-header">
    <span className="eyebrow">CIPET GYAN</span>
    <h1>Disclaimer – Independent Educational &amp; Industry Support Platform</h1>
    <p className="legal-updated">Independent platform notice</p>
    <p>CIPET GYAN is an independently operated educational, informational and industry-support initiative.</p>
  </header>

  <section className="legal-section">
    <h2>Independent Identity</h2>
    <p>CIPET GYAN is a private, independent platform and is not an official website, channel, department, centre or representative of the Central Institute of Petrochemicals Engineering &amp; Technology (CIPET), Government of India, Ministry of Chemicals &amp; Fertilizers, or any of its affiliated institutions.</p>
    <p>CIPET GYAN is not owned, operated, managed, sponsored, endorsed, authorized or officially associated with CIPET or any Government authority.</p>
    <p>The name CIPET GYAN is used to identify this independent educational and industry-support initiative. Its use does not imply any government recognition, institutional affiliation, authorization, partnership or endorsement.</p>
  </section>

  <section className="legal-section">
    <h2>Nature of Services</h2>
    <p>CIPET GYAN independently provides educational information, study materials, exam preparation support, career guidance, recruitment assistance, technical consultancy, industrial support and other related services.</p>
    <p>All educational materials, notes, mock tests, guidance and industry-related content are independently prepared or compiled for informational and learning purposes.</p>
  </section>

  <section className="legal-section">
    <h2>Important Clarification</h2>
    <ul>
      <li>CIPET GYAN does not conduct official CIPET entrance examinations or admission processes.</li>
      <li>It does not issue official CIPET certificates, diplomas or degrees.</li>
      <li>It does not guarantee admission, examination results, employment or placement.</li>
      <li>It does not represent itself as an official recruitment agency or placement cell of CIPET.</li>
      <li>Any information relating to CIPET admissions, courses, examinations, fees, results or notifications should be independently verified through CIPET&apos;s official website and authorized communication channels.</li>
    </ul>
  </section>

  <section className="legal-section">
    <h2>Independent Responsibility</h2>
    <p>Users are advised to verify important information directly from the concerned official institutions before making academic, financial, employment or professional decisions.</p>
    <p>CIPET GYAN shall not be responsible for any misunderstanding arising from users assuming an official government or institutional association.</p>
  </section>

  <section className="legal-section">
    <h2>Our Identity</h2>
    <p>An independent platform committed to educational guidance, skill development awareness, career support and the growth of the plastics and polymer industry.</p>
    <p>Official CIPET Website: <a href="https://www.cipet.gov.in/" target="_blank" rel="noreferrer">https://www.cipet.gov.in/</a></p>
  </section>

  <p className="legal-copyright">© CIPET GYAN – All Rights Reserved.</p>
  <p className="legal-home"><Link to="/">Return to CIPET GYAN</Link></p>
</main>;

export default Disclaimer;
