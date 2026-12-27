export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: 'Interiors' | 'Treatments' | 'Details';
  featured?: boolean;
}

/**
 * Curated gallery showcasing Kalyani Spa's real photography (k1.webp â€“ k18.webp)
 * with zero repeated images and descriptive SEO ALT text for Ballari, Karnataka.
 */
export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 'k17-arched-suite',
    src: '/images/luxury-spa-interior-ballari.webp',
    alt: 'Serene arched-window twin massage suite with soft warm wall lighting and bathrobes at Kalyani Spa Ballari',
    title: 'Arched Window Sanctuary Suite',
    category: 'Interiors',
    featured: true,
  },
  {
    id: 'k14-brass-urli-decor',
    src: '/images/rose-petal-wellness-decor-ballari.webp',
    alt: 'Brass urli bowls filled with fresh rose petals flanking green foliage and river pebbles at Kalyani Spa Ballari',
    title: 'Botanical Welcome & Rose Petals',
    category: 'Details',
  },
  {
    id: 'k11-swan-towel-detail',
    src: '/images/relaxing-spa-bed-swan-towel-ballari.webp',
    alt: 'Freshly sculpted white swan towel resting on treatment bed in warm golden light at Kalyani Spa Ballari',
    title: 'Warm Suite Preparation',
    category: 'Details',
  },
  {
    id: 'k4-wood-suite',
    src: '/images/luxury-wood-massage-room-ballari.webp',
    alt: 'Private warm wood-paneled twin massage room with ambient lighting and oil trays at Kalyani Spa Ballari',
    title: 'Signature Wood-Paneled Suite',
    category: 'Interiors',
  },
  {
    id: 'k1-buddha-couple-room',
    src: '/images/couple-massage-room-buddha-ballari.webp',
    alt: 'Warmly lit couple massage room featuring serene Buddha artwork and twin therapy beds at Kalyani Spa Ballari',
    title: 'Twin Couple Therapy Room',
    category: 'Treatments',
  },
  {
    id: 'k16-relax-stones',
    src: '/images/aromatherapy-oil-relax-stones-ballari.webp',
    alt: 'Warm amber essential oil bottles beside smooth basalt stones engraved Body and Relax at Kalyani Spa Ballari',
    title: 'Essential Oils & Warm Stones',
    category: 'Details',
  },
  {
    id: 'k15-grand-arched-suite',
    src: '/images/arched-window-treatment-suite-ballari.webp',
    alt: 'Spacious arched-window treatment suite with maroon bed runners, bathrobes, and gold frame doorway at Kalyani Spa Ballari',
    title: 'Private Deep Relaxation Room',
    category: 'Treatments',
  },
  {
    id: 'k9-facial-suite',
    src: '/images/facial-treatment-spa-room-ballari.webp',
    alt: 'Twin spa suite equipped with facial steamer, oil dispensers, and clean linens at Kalyani Spa Ballari',
    title: 'Facial & Body Care Suite',
    category: 'Treatments',
  },
  {
    id: 'k18-foot-spa-chairs',
    src: '/images/foot-spa-relaxation-chairs-ballari.webp',
    alt: 'Twin leather foot spa and pedicure recliner chairs beneath illuminated Buddha portrait at Kalyani Spa Ballari',
    title: 'Foot Spa & Relaxation Lounge',
    category: 'Treatments',
  },
  {
    id: 'k6-buddha-suite-view',
    src: '/images/twin-buddha-therapy-room-ballari.webp',
    alt: 'Bright alternate view of twin therapy room with Buddha and botanical oil artwork at Kalyani Spa Ballari',
    title: 'Calm Buddha Therapy Suite',
    category: 'Interiors',
  },
  {
    id: 'k10-hydrotherapy-bath',
    src: '/images/hydrotherapy-bath-chamber-ballari.webp',
    alt: 'Symmetrical twin bath chamber featuring marble checkered tiling and golden arched alcoves at Kalyani Spa Ballari',
    title: 'Hydrotherapy & Bath Chamber',
    category: 'Interiors',
  },
  {
    id: 'k3-jacuzzi-suite',
    src: '/images/private-jacuzzi-spa-tub-ballari.webp',
    alt: 'Private marble-walled Jacuzzi soaking tub room with pendant lighting at Kalyani Spa Ballari',
    title: 'Private Jacuzzi Bath Room',
    category: 'Interiors',
  },
  {
    id: 'k13-jacuzzi-view',
    src: '/images/jacuzzi-soaking-suite-interior-ballari.webp',
    alt: 'Alternate perspective of the enclosed marble Jacuzzi soaking suite at Kalyani Spa Ballari',
    title: 'Soaking & Hydro Bath Suite',
    category: 'Interiors',
  },
  {
    id: 'k8-private-shower',
    src: '/images/luxury-spa-shower-suite-ballari.webp',
    alt: 'Clean glass-enclosed marble rain shower and private washroom inside Kalyani Spa Ballari',
    title: 'Private Suite Shower Amenities',
    category: 'Details',
  },
  {
    id: 'k2-reception-lounge',
    src: '/images/spa-reception-entrance-lounge-ballari.webp',
    alt: 'Guest reception lounge with carved wooden entrance doors and seating area at Kalyani Spa Ballari',
    title: 'Entrance & Reception Lounge',
    category: 'Interiors',
  },
  {
    id: 'k7-waiting-area',
    src: '/images/spa-waiting-area-interior-ballari.webp',
    alt: 'Interior waiting sofa and staircase corner inside Kalyani Spa reception area in Ballari',
    title: 'Guest Waiting Lounge',
    category: 'Interiors',
  },
  {
    id: 'k12-beauty-nook',
    src: '/images/beauty-nail-lounge-interior-ballari.webp',
    alt: 'Manicure and beauty lounge beside green garden-view curtains at Kalyani Spa Ballari',
    title: 'Beauty & Nail Care Corner',
    category: 'Treatments',
  },
];
