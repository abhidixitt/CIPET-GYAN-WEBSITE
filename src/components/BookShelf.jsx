import { useEffect, useState } from "react";
import { ArrowRight, Eye, MessageCircle, X, ZoomIn } from "lucide-react";
import { Link } from "react-router-dom";
import { bookOrderUrl, books } from "../data/books";

const BookCard = ({ book, expanded, onToggle, onPreview }) => (
  <article className={`book-card${expanded ? " is-expanded" : ""}`}>
    <div className="book-cover-wrap"><img className="book-cover" src={book.cover} alt={`${book.title} book cover`} loading="lazy" /></div>
    <div className="book-card-info">
      <div className="book-card-title"><div><h3>{book.title}</h3><p>{book.description}</p></div><strong className="book-price">{book.price}</strong></div>
      <div className="book-actions">
        {onToggle && <button className="button button-outline book-preview-toggle" type="button" onClick={onToggle} aria-expanded={expanded}>
          {expanded ? <X size={16} /> : <Eye size={16} />}{expanded ? "Hide sample pages" : `View ${book.previews.length} sample pages`}
        </button>}
        <a className="button button-primary book-buy-button" href={bookOrderUrl(book.title)} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Buy now</a>
      </div>
    </div>
    {expanded && <div className="book-previews" aria-label={`${book.title} sample pages`}>
      {book.previews.map((image, index) => <figure className="book-preview-page" key={image}>
        <button className="book-preview-open" type="button" onClick={() => onPreview({ image, title: book.title, page: index + 1 })} aria-label={`Zoom ${book.title}, sample page ${index + 1}`}>
          <img src={image} alt="" loading="lazy" /><span><ZoomIn size={15} /> Zoom sample</span>
        </button>
        <figcaption>Sample page {index + 1}</figcaption>
      </figure>)}
    </div>}
  </article>
);

const BookShelf = ({ compact = false }) => {
  const [openBook, setOpenBook] = useState(null);
  const [selectedPreview, setSelectedPreview] = useState(null);

  useEffect(() => {
    if (!selectedPreview) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedPreview(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedPreview]);

  return <section id={compact ? "home-books" : "books"} className={`book-shelf${compact ? " book-shelf-compact" : ""}`} aria-labelledby={compact ? "home-book-heading" : "education-book-heading"}>
    <div className="book-shelf-heading"><div><span className="eyebrow">CIPET GYAN BOOKS</span><h2 id={compact ? "home-book-heading" : "education-book-heading"}>{compact ? "Study books for your next step." : "Explore our study books."}</h2></div>
      {compact && <Link className="text-action" to="/education/#books">Browse all books <ArrowRight size={16} /></Link>}
    </div>
    <div className="book-grid">{books.map((book, index) => <BookCard key={book.title} book={book} expanded={!compact && openBook === index} onPreview={setSelectedPreview} onToggle={compact ? null : () => setOpenBook((current) => current === index ? null : index)} />)}</div>
    {selectedPreview && <div className="book-preview-lightbox" role="dialog" aria-modal="true" aria-label={`${selectedPreview.title}, sample page ${selectedPreview.page}`}>
      <button className="book-preview-backdrop" type="button" aria-label="Close sample preview" onClick={() => setSelectedPreview(null)} />
      <div className="book-preview-lightbox-content">
        <button className="book-preview-close" type="button" aria-label="Close sample preview" autoFocus onClick={() => setSelectedPreview(null)}><X size={21} /></button>
        <img src={selectedPreview.image} alt={`${selectedPreview.title}, enlarged sample page ${selectedPreview.page}`} />
        <p>{selectedPreview.title} · Sample page {selectedPreview.page}</p>
      </div>
    </div>}
  </section>;
};

export default BookShelf;
