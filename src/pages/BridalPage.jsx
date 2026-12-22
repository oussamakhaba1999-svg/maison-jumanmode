import { bridal } from '../data/bridal';
import { whatsapp } from '../constants/links';
import dress1 from '../assets/images/bridal-1.webp';
import dress2 from '../assets/images/bridal-2.webp';

const ask = (what) => whatsapp(`Hello Maison Jumanmode, I would like to ask about ${what}.`);
const dresses = [
  { image: dress1, width: 842, height: 1280, name: 'Bridal design 01', alt: 'Bride in a full skirted white gown with sheer beaded sleeves, holding a bouquet in a garden' },
  { image: dress2, width: 857, height: 1280, name: 'Bridal design 02', alt: 'Bride in a white satin gown with sheer sleeves and a tiara, turned to the side' },
];

export default function BridalPage() {
  return (
    <main className="page">
      <div className="wrap split-head"><h1>Bridal dresses</h1><p>To buy or to rent, fitted to you in Morocco.</p></div>
      <div className="wrap dresses">
        {dresses.map((d) => (
          <article key={d.name}>
            <img src={d.image} alt={d.alt} width={d.width} height={d.height} />
            <div className="product-info"><h2>{d.name}</h2><a className="text-link" href={ask(d.name)} target="_blank" rel="noreferrer">Ask about this dress</a></div>
          </article>
        ))}
      </div>
      <section className="journey">
        <div className="wrap">
          <h2>With you until the wedding day</h2>
          <p>{bridal.description}</p>
          <ol>
            <li><h3>First sketch</h3><p>We talk about the day, the silhouette and the beadwork, then draw your dress.</p></li>
            <li><h3>Three to four fittings</h3><p>Pattern, tailoring and alterations, adjusted to you at each session.</p></li>
            <li><h3>The wedding day</h3><p>We can come to you, help you dress and check every last detail.</p></li>
          </ol>
          <a className="btn btn-on" href={ask('a bridal consultation')} target="_blank" rel="noreferrer">Book a consultation</a>
        </div>
      </section>
    </main>
  );
}
