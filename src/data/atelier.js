import garnet from '../assets/images/bag-garnet.webp';
import sapphire from '../assets/images/bag-sapphire.webp';
import rose from '../assets/images/bag-rose.webp';
import noir from '../assets/images/bag-noir.webp';
import noirRing from '../assets/images/bag-noir-ring.webp';
import leopard from '../assets/images/bag-leopard.webp';
import pearlHandle from '../assets/images/bag-pearl-handle.webp';
import noirPearl from '../assets/images/bag-noir-pearl-handle.webp';

/**
 * Bags photographed by the atelier that have no online price.
 * The first four also hang in the home page hero, so they carry a colour theme:
 * field = page colour, ink = text on it, bead = [light, mid, dark] for drawing beads.
 */
export const heroBags = [
  { id: 'garnet', name: 'Garnet', image: garnet, width: 1019, height: 1080, focus: '50% 60%', alt: 'Deep red beaded bag with a round top handle', field: '#5c0713', ink: '#ffffff', bead: ['#ff7a83', '#b80a1d', '#3d0006'] },
  { id: 'sapphire', name: 'Sapphire', image: sapphire, width: 736, height: 1024, focus: '50% 66%', alt: 'Royal blue beaded bag on a gold chain', field: '#12125e', ink: '#ffffff', bead: ['#8d92ff', '#2321b8', '#07063d'] },
  { id: 'rose', name: 'Rose', image: rose, width: 586, height: 780, focus: '50% 50%', alt: 'Rose and amber beaded bag with a pearl handle, held above the grass', field: '#8f3a34', ink: '#ffffff', bead: ['#ffe0d6', '#e08878', '#87362c'] },
  { id: 'noir', name: 'Noir', image: noir, width: 1080, height: 1080, focus: '50% 50%', alt: 'Black bag made of large textured beads', field: '#c6cae2', ink: '#15131f', bead: ['#9b9bb0', '#24232d', '#000000'] },
];

export const galleryBags = [
  { id: 'leopard', name: 'Leopard', image: leopard, width: 736, height: 811, alt: 'Brown and black leopard pattern beaded bag' },
  { id: 'noir-ring', name: 'Noir with ring handles', image: noirRing, width: 736, height: 1104, alt: 'Black beaded bag with metal ring handles' },
  { id: 'pearl-handle', name: 'Pearl', image: pearlHandle, width: 736, height: 920, alt: 'White pearl beaded bag with a braided pearl handle' },
  { id: 'noir-pearl', name: 'Noir with crystal handle', image: noirPearl, width: 1066, height: 1280, alt: 'Black beaded bag with a clear crystal handle' },
];
