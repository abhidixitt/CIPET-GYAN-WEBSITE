import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const pageMeta = {
  "/": ["CIPET GYAN | Plastics & Polymer Learning", "Study resources, video lessons, mock tests, and career support for CIPET students."],
  "/about": ["About CIPET GYAN | Independent Plastics & Polymer Platform", "Learn about CIPET GYAN, an independent technical education, career support and industry guidance platform."],
  "/services": ["Our Services | CIPET GYAN", "Explore technical education, recruitment support, career guidance, laboratory support and consultancy services."],
  "/careers": ["Careers & Jobs | CIPET GYAN", "Explore plastics and polymer job updates, candidate support and recruitment coordination."],
  "/education": ["Education & Learning | CIPET GYAN", "Technical learning support and study resources for plastics and polymer students."],
  "/contact": ["Contact CIPET GYAN | Enquiries & Support", "Contact CIPET GYAN about technical services, career support, recruitment and education."],
  "/disclaimer": ["Disclaimer | CIPET GYAN", "Independence, service scope and outcome disclaimers for CIPET GYAN."],
  "/terms-and-conditions": ["Terms and Conditions | CIPET GYAN", "Terms for using the CIPET GYAN website, learning app, services and enquiry forms."],
  "/privacy-policy": ["Privacy Policy | CIPET GYAN", "How CIPET GYAN handles account, learning, payment and website enquiry information."],
  "/refund-policy": ["Refund Policy | CIPET GYAN", "Refund information for CIPET GYAN digital learning content and purchases."],
  "/delete-account": ["Account and Data Deletion | CIPET GYAN", "How to request deletion of a CIPET GYAN account and associated personal data."],
};

const socialImage = "https://cipetgyan.me/cipet-gyan-new-logo.jpeg";
const homepageShareImage = "https://cipetgyan.me/images/cipet-share-preview.jpg";

const RouteMetadata = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const canonicalUrl = `https://cipetgyan.me${normalizedPath === "/" ? "/" : `${normalizedPath}/`}`;
    const [title, description] = pageMeta[normalizedPath] || ["Page not found | CIPET GYAN", "This CIPET GYAN page could not be found."];
    const image = normalizedPath === "/" ? homepageShareImage : socialImage;
    document.title = title;
    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) descriptionTag.setAttribute("content", description);
    const canonicalTag = document.querySelector('link[rel="canonical"]');
    if (canonicalTag) canonicalTag.setAttribute("href", canonicalUrl);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonicalUrl);
    document.querySelector('meta[property="og:image"]')?.setAttribute("content", image);
    document.querySelector('meta[property="og:image:alt"]')?.setAttribute("content", normalizedPath === "/" ? "CIPET GYAN plastics and polymer learning" : "CIPET GYAN logo");
    const imageWidthTag = document.querySelector('meta[property="og:image:width"]');
    const imageHeightTag = document.querySelector('meta[property="og:image:height"]');
    if (normalizedPath === "/") {
      imageWidthTag?.setAttribute("content", "1200");
      imageHeightTag?.setAttribute("content", "630");
    } else {
      imageWidthTag?.remove();
      imageHeightTag?.remove();
    }
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", description);
    document.querySelector('meta[name="twitter:image"]')?.setAttribute("content", image);
  }, [pathname]);
  return null;
};
export default RouteMetadata;
