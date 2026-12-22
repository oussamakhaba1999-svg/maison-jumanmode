import { Link } from 'react-router-dom';
import story from '../assets/images/our-story.webp';

export default function AboutPage() {
  return (
    <main className="page">
      <section className="wrap story">
        <img src={story} width="768" height="1364" alt="Maison Jumanmode bridal couture portrait beside a white lace dress" />
        <div>
          <h1>A quiet atelier in Morocco</h1>
          <p>Maison Jumanmode was born from a love of texture, patience and beauty. Our artisans shape each bag bead by bead, with crystal and natural agate, so no two are exactly alike.</p>
          <p>The same hands make our bridal couture: corsets, embroidery, and gowns fitted to the woman who will wear them.</p>
          <p>We make small batches on purpose. It keeps the quality high and gives every piece its own character.</p>
          <div className="actions"><Link className="btn" to="/shop">Shop handmade bags</Link><Link className="btn btn-line" to="/bridal">See bridal dresses</Link></div>
        </div>
      </section>
    </main>
  );
}
