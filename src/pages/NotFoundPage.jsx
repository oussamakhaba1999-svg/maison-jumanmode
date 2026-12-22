import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="page"><section className="wrap narrow">
      <h1>This page is not here</h1><p>It may have moved, or the piece may be gone.</p>
      <div className="actions"><Link className="btn" to="/shop">Shop handmade bags</Link><Link className="btn btn-line" to="/">Go home</Link></div>
    </section></main>
  );
}
