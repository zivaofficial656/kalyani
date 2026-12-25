export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: 'Interiors' | 'Treatments' | 'Details';
  featured?: boolean;
}

/**
 * Curated gallery showcasing Kalyani Spa's real photography (k1.webp – k18.webp)
 * with zero repeated images and descriptive SEO ALT text for Latur, Maharashtra.
 */
export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 'k17-arched-suite',
    src: '/images/k17.webp',
    alt: 'Serene arched-window twin massage suite with soft warm wall lighting and bathrobes at Kalyani Spa Latur',
    title: 'Arched Window Sanctuary Suite',
    category: 'Interiors',
    featured: true,
  },
  {
    id: 'k14-brass-urli-decor',
    src: '/images/k14.webp',
    alt: 'Brass urli bowls filled with fresh rose petals flanking green foliage and river pebbles at Kalyani Spa Latur',
    title: 'Botanical Welcome & Rose Petals',
    category: 'Details',
  },
  {
    id: 'k11-swan-towel-detail',
    src: '/images/k11.webp',
    alt: 'Freshly sculpted white swan towel resting on treatment bed in warm golden light at Kalyani Spa Latur',
    title: 'Warm Suite Preparation',
    category: 'Details',
  },
  {
    id: 'k4-wood-suite',
    src: '/images/k4.webp',
    alt: 'Private warm wood-paneled twin massage room with ambient lighting and oil trays at Kalyani Spa Latur',
    title: 'Signature Wood-Paneled Suite',
    category: 'Interiors',
  },
  {
    id: 'k1-buddha-couple-room',
    src: '/images/k1.webp',
    alt: 'Warmly lit couple massage room featuring serene Buddha artwork and twin therapy beds at Kalyani Spa Latur',
    title: 'Twin Couple Therapy Room',
    category: 'Treatments',
  },
  {
    id: 'k16-relax-stones',
    src: '/images/k16.webp',
    alt: 'Warm amber essential oil bottles beside smooth basalt stones engraved Body and Relax at Kalyani Spa Latur',
    title: 'Essential Oils & Warm Stones',
    category: 'Details',
  },
  {
    id: 'k15-grand-arched-suite',
    src: '/images/k15.webp',
    alt: 'Spacious arched-window treatment suite with maroon bed runners, bathrobes, and gold frame doorway at Kalyani Spa Latur',
    title: 'Private Deep Relaxation Room',
    category: 'Treatments',
  },
  {
    id: 'k9-facial-suite',
    src: '/images/k9.webp',
    alt: 'Twin spa suite equipped with facial steamer, oil dispensers, and clean linens at Kalyani Spa Latur',
    title: 'Facial & Body Care Suite',
    category: 'Treatments',
  },
  {
    id: 'k18-foot-spa-chairs',
    src: '/images/k18.webp',
    alt: 'Twin leather foot spa and pedicure recliner chairs beneath illuminated Buddha portrait at Kalyani Spa Latur',
    title: 'Foot Spa & Relaxation Lounge',
    category: 'Treatments',
  },
  {
    id: 'k6-buddha-suite-view',
    src: '/images/k6.webp',
    alt: 'Bright alternate view of twin therapy room with Buddha and botanical oil artwork at Kalyani Spa Latur',
    title: 'Calm Buddha Therapy Suite',
    category: 'Interiors',
  },
  {
    id: 'k10-hydrotherapy-bath',
    src: '/images/k10.webp',
    alt: 'Symmetrical twin bath chamber featuring marble checkered tiling and golden arched alcoves at Kalyani Spa Latur',
    title: 'Hydrotherapy & Bath Chamber',
    category: 'Interiors',
  },
  {
    id: 'k3-jacuzzi-suite',
    src: '/images/k3.webp',
    alt: 'Private marble-walled Jacuzzi soaking tub room with pendant lighting at Kalyani Spa Latur',
    title: 'Private Jacuzzi Bath Room',
    category: 'Interiors',
  },
  {
    id: 'k13-jacuzzi-view',
    src: '/images/k13.webp',
    alt: 'Alternate perspective of the enclosed marble Jacuzzi soaking suite at Kalyani Spa Latur',
    title: 'Soaking & Hydro Bath Suite',
    category: 'Interiors',
  },
  {
    id: 'k8-private-shower',
    src: '/images/k8.webp',
    alt: 'Clean glass-enclosed marble rain shower and private washroom inside Kalyani Spa Latur',
    title: 'Private Suite Shower Amenities',
    category: 'Details',
  },
  {
    id: 'k2-reception-lounge',
    src: '/images/k2.webp',
    alt: 'Guest reception lounge with carved wooden entrance doors and seating area at Kalyani Spa Latur',
    title: 'Entrance & Reception Lounge',
    category: 'Interiors',
  },
  {
    id: 'k7-waiting-area',
    src: '/images/k7.webp',
    alt: 'Interior waiting sofa and staircase corner inside Kalyani Spa reception area in Latur',
    title: 'Guest Waiting Lounge',
    category: 'Interiors',
  },
  {
    id: 'k12-beauty-nook',
    src: '/images/k12.webp',
    alt: 'Manicure and beauty lounge beside green garden-view curtains at Kalyani Spa Latur',
    title: 'Beauty & Nail Care Corner',
    category: 'Treatments',
  },
];
