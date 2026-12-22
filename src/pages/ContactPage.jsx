import { socialLinks, whatsapp } from '../constants/links';

export default function ContactPage() {
  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    window.open(whatsapp(`Hello Maison Jumanmode, I am ${f.get('name')}.\n\n${f.get('message')}`), '_blank', 'noopener');
  };
  return (
    <main className="page">
      <section className="wrap contact">
        <div>
          <h1>Write to us</h1>
          <p>For private orders, custom requests, fittings or collaborations.</p>
          <p><a className="text-link" href={socialLinks.instagram} target="_blank" rel="noreferrer">Instagram</a></p>
          <p><a className="text-link" href={socialLinks.facebook} target="_blank" rel="noreferrer">Facebook</a></p>
        </div>
        <form onSubmit={send}>
          <label>Your name<input name="name" autoComplete="name" required /></label>
          <label>Your message<textarea name="message" rows="6" required /></label>
          <button className="btn">Continue on WhatsApp</button>
          <p className="hint">This opens WhatsApp with your message ready. You press send there.</p>
        </form>
      </section>
    </main>
  );
}
