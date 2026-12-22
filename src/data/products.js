import bag1 from '../assets/images/bag-crystal.webp';
import bag2 from '../assets/images/bag-jet-crystal-handle.webp';
import bag3 from '../assets/images/bag-gold-chain-pair.webp';
import bag4 from '../assets/images/bag-pink-purple.webp';
import bag5 from '../assets/images/bag-pearl-soft.webp';
import bag6 from '../assets/images/bag-jet-chain.webp';

const products = [
  {
    id: 'noir-crystal-box',
    name: 'Noir Crystal Box Bag',
    price: 102,
    category: 'Statement',
    limitedEdition: true,
    stock: 3,
    image: bag1,
    width: 311,
    height: 391,
    alt: 'Clear crystal beaded bag with a rounded top handle',
    bead: 'crystal',
    description:
      'A structured black crystal beaded bag with couture lines, handcrafted for dramatic evening elegance.',
    materials: ['Crystal', 'Glass Beads', 'Agate Detail'],
  },
  {
    id: 'aurora-mini',
    name: 'Aurora Mini Clutch',
    price: 61,
    category: 'Mini',
    limitedEdition: false,
    stock: 7,
    image: bag2,
    width: 720,
    height: 864,
    alt: 'Black beaded bag held by its clear crystal handle',
    bead: 'jet',
    description:
      'A compact handcrafted mini bag with reflective beadwork and refined feminine proportions.',
    materials: ['Crystal', 'Seed Beads', 'Agate Accent'],
  },
  {
    id: 'sahara-shoulder',
    name: 'Sahara Shoulder Bag',
    price: 107,
    category: 'Shoulder',
    limitedEdition: true,
    stock: 4,
    image: bag3,
    width: 736,
    height: 736,
    alt: 'A black and a pearl clutch with gold chains',
    bead: 'pearl',
    description:
      'An elegant shoulder silhouette finished with artisanal bead textures and hand-set agate elements.',
    materials: ['Agate Stone', 'Crystal Beads', 'Silk Lining'],
  },
  {
    id: 'lune-pouch',
    name: 'Lune Beaded Pouch',
    price: 85,
    category: 'Pouch',
    limitedEdition: false,
    stock: 10,
    image: bag4,
    width: 675,
    height: 1200,
    alt: 'Pink and purple beaded crossbody bags',
    bead: 'pink',
    description:
      'A soft evening pouch with luminous beading, designed for understated luxury styling.',
    materials: ['Crystal', 'Pearl Beads', 'Agate Clasp'],
  },
  {
    id: 'muse-hobo',
    name: 'Muse Soft Hobo',
    price: 79,
    category: 'Daily Luxury',
    limitedEdition: true,
    stock: 5,
    image: bag5,
    width: 720,
    height: 786,
    alt: 'Soft pearl beaded bag on ivory fabric',
    bead: 'pearl',
    description:
      'A fluid hobo form with intricate handcrafted beading, blending contemporary ease and luxury detail.',
    materials: ['Seed Beads', 'Crystal', 'Agate Charm'],
  },
  {
    id: 'eclat-evening',
    name: 'Eclat Evening Clutch',
    price: 65,
    category: 'Evening',
    limitedEdition: false,
    stock: 6,
    image: bag6,
    width: 586,
    height: 780,
    alt: 'Black beaded bag on a silver chain, worn over linen',
    bead: 'jet',
    description:
      'A high-shine evening clutch crafted with faceted crystals and precision hand-beading.',
    materials: ['Crystal', 'Agate Stone', 'Metal Frame'],
  },
];

export default products;
