export interface SpaService {
  slug: string;
  name: string;
  shortTitle: string;
  category: 'Massage Therapy' | 'Skin & Body' | 'Holistic & Couples';
  image: string;
  imageAlt: string;
  shortDescription: string;
  overview: string;
  benefits: string[];
  experienceSteps: string[];
  idealFor: string[];
  priceNote?: string;
  durationNote?: string;
  seoTitle: string;
  seoDescription: string;
  popular?: boolean;
}

/**
 * Every service uses a unique real spa photo from public/images/,
 * matched carefully to its visual content with descriptive Ballari SEO ALT text.
 */
export const spaServices: SpaService[] = [
  {
    slug: 'full-body-massage',
    name: 'Full Body Massage',
    shortTitle: 'Full Body Massage',
    category: 'Massage Therapy',
    image: '/images/luxury-wood-massage-room-ballari.webp',
    imageAlt:
      'Warm wood-paneled private twin massage room prepared with fresh towels and oil dispensers for full body massage at Kalyani Spa Ballari',
    shortDescription:
      'Unhurried head-to-toe bodywork crafted with gentle rhythmic strokes and warm oils to release fatigue and restore balance.',
    overview:
      'Our signature Full Body Massage at Kalyani Spa in Ballari invites your body into deep ease. Tailored pressure flows seamlessly across the back, shoulders, arms, and legs to quiet muscular tension, nourish the skin, and leave you feeling rested and grounded.',
    benefits: [
      'Helps relieve everyday muscle stiffness and physical fatigue',
      'Supports healthy circulation and natural relaxation response',
      'Tailored pressure from gentle calming strokes to firmer focus',
      'Performed inside a calm, private treatment suite in Ballari',
    ],
    experienceSteps: [
      'Brief welcome consultation to understand your comfort areas and pressure preference',
      'Warm aromatic oil selection tailored to your relaxation goals',
      'Continuous full-body massage sequence focusing on tension zones',
      'Quiet unhurried finish so you return to your day feeling refreshed',
    ],
    idealFor: [
      'Busy professionals seeking restorative body massage in Ballari',
      'Guests experiencing travel or work-related stiffness',
      'First-time spa visitors looking for complete head-to-toe calm',
    ],
    seoTitle: 'Full Body Massage in Ballari | Kalyani Spa',
    seoDescription:
      'Experience a calm, personalized full body massage at Kalyani Spa in Ballari, Karnataka. Relieve everyday tension in a serene luxury wellness centre.',
    popular: true,
  },
  {
    slug: 'aromatherapy-massage',
    name: 'Aromatherapy Massage',
    shortTitle: 'Aromatherapy',
    category: 'Massage Therapy',
    image: '/images/aromatherapy-oil-relax-stones-ballari.webp',
    imageAlt:
      'Amber essential oil bottles beside smooth warm black massage stones engraved Body and Relax at Kalyani Spa Ballari',
    shortDescription:
      'Fragrant essential oil blends paired with soothing rhythmic touch to calm the senses and invite deep mental clarity.',
    overview:
      'Aromatherapy at Kalyani Spa unites calming fragrant oils with fluid, restorative massage strokes. Designed as an unhurried sensory retreat at our wellness centre in Ballari, each session gently eases stress while enveloping you in subtle, natural warmth.',
    benefits: [
      'Encourages emotional calm and quiet mental clarity',
      'Nourishes dry, tired skin with delicate oils',
      'Ideal for easing restlessness and promoting peaceful rest',
      'Aroma intensity suited carefully to personal sensitivities',
    ],
    experienceSteps: [
      'Guided scent preference check prior to entering your treatment suite',
      'Gentle inhalation pause to center your breathing',
      'Smooth, rhythmic oil massage across back, neck, shoulders, and limbs',
      'Warm linen finish leaving skin soft and delicately refreshed',
    ],
    idealFor: [
      'Guests seeking stress relief at a luxury spa in Ballari',
      'Sensory-focused self-care and quiet weekend unwinding',
      'Lighter-pressure lovers who enjoy soothing aromatic warmth',
    ],
    seoTitle: 'Aromatherapy Massage in Ballari | Kalyani Spa',
    seoDescription:
      'Unwind with soothing aromatherapy massage at Kalyani Spa in Ballari, Karnataka. Enquire via call or WhatsApp for appointments.',
    popular: true,
  },
  {
    slug: 'swedish-massage',
    name: 'Swedish Massage',
    shortTitle: 'Swedish Massage',
    category: 'Massage Therapy',
    image: '/images/relaxing-spa-bed-swan-towel-ballari.webp',
    imageAlt:
      'Freshly folded white swan towel on massage bed with soft warm ambient light at Kalyani Spa Ballari',
    shortDescription:
      'Classic long gliding strokes and balanced kneading designed to gently unwind tight muscles and enhance overall ease.',
    overview:
      'Rooted in timeless bodywork principles, Swedish Massage is one of the most cherished treatments at our massage centre in Ballari. Long, flowing strokes and soft circular movements ease surface tension, promote supple movement, and restore serene comfort.',
    benefits: [
      'Promotes gentle relaxation throughout the entire body',
      'Supports joint ease and everyday flexibility',
      'Balanced, comfortable pressure ideal for regular wellness visits',
      'Creates a quiet pause away from urban noise and screens',
    ],
    experienceSteps: [
      'Quick intake check on comfort level and areas needing attention',
      'Progressive warm-up strokes along back and shoulders',
      'Balanced kneading and flowing effleurage movements',
      'Calm concluding shoulder and neck release',
    ],
    idealFor: [
      'First-time guests searching for the best spa in Ballari',
      'Regular monthly relaxation and self-care routines',
      'Anyone seeking smooth, balanced massage pressure',
    ],
    seoTitle: 'Swedish Massage in Ballari | Kalyani Spa',
    seoDescription:
      'Enjoy a serene classic Swedish massage at Kalyani Spa, a premier massage centre in Ballari, Karnataka.',
    popular: true,
  },
  {
    slug: 'deep-tissue-massage',
    name: 'Deep Tissue Massage',
    shortTitle: 'Deep Tissue Massage',
    category: 'Massage Therapy',
    image: '/images/arched-window-treatment-suite-ballari.webp',
    imageAlt:
      'Spacious arched-window twin treatment suite with bathrobes and clean linens for deep tissue massage at Kalyani Spa Ballari',
    shortDescription:
      'Focused, slow pressure targeting deeper muscular layers to address persistent knots, neck stiffness, and postural strain.',
    overview:
      'Our Deep Tissue Massage takes an attentive, measured approach to areas carrying chronic tension. Performed calmly without rushing, focused strokes reach deeper muscle groups along the upper back, neck, shoulders, and lower back to restore comfort and mobility.',
    benefits: [
      'Addresses persistent knots and postural tightness',
      'Supports recovery after long drives, workouts, or desk hours',
      'Pressure carefully calibrated with your ongoing feedback',
      'Leaves tired muscles feeling noticeably lighter and looser',
    ],
    experienceSteps: [
      'Consultation pinpointing areas of tightness or soreness',
      'Gentle warm-up phase to prepare surface muscle tissue',
      'Slow, focused deeper strokes across targeted tension lines',
      'Relaxing cooldown sweeps to leave the body settled',
    ],
    idealFor: [
      'Desk workers experiencing neck and upper-back tension',
      'Active individuals looking for restorative recovery bodywork',
      'Guests preferring firmer, deliberate massage techniques',
    ],
    seoTitle: 'Deep Tissue Massage in Ballari | Kalyani Spa',
    seoDescription:
      'Relieve persistent muscle tension and stiffness with focused deep tissue massage at Kalyani Spa in Ballari, Karnataka.',
    popular: true,
  },
  {
    slug: 'thai-massage',
    name: 'Thai & Foot Spa Therapy',
    shortTitle: 'Thai & Foot Spa',
    category: 'Holistic & Couples',
    image: '/images/foot-spa-relaxation-chairs-ballari.webp',
    imageAlt:
      'Twin leather foot spa and pedicure recliner chairs beneath serene Buddha artwork at Kalyani Spa Ballari',
    shortDescription:
      'A grounding restorative therapy combining mindful acupressure, gentle stretching, and soothing foot-spa comfort.',
    overview:
      'Inspired by time-honored Eastern bodywork, our Thai & Foot Spa Therapy emphasizes alignment, breath, and effortless relief. Rhythmic pressure helps release fatigue across tired feet, legs, shoulders, and back to restore quiet vitality.',
    benefits: [
      'Encourages natural flexibility and light, rested legs',
      'Awakens steady, balanced energy after long days on your feet',
      'Mindful rhythmic pacing calms both breath and posture',
      'Comforting holistic wellness session in Ballari',
    ],
    experienceSteps: [
      'Brief check-in regarding comfort and areas of fatigue',
      'Soothing foot-spa settle-in to ease lower-body tension',
      'Rhythmic pressure and gentle stretching matched to your comfort',
      'Calm concluding shoulder and neck release',
    ],
    idealFor: [
      'Travelers and professionals seeking better leg and back comfort',
      'Guests who enjoy grounding holistic pressure work',
      'Wellness visitors exploring traditional therapies in Ballari',
    ],
    seoTitle: 'Thai & Foot Spa Massage in Ballari | Kalyani Spa',
    seoDescription:
      'Discover soothing Thai and foot spa massage therapy at Kalyani Spa wellness centre in Ballari, Karnataka.',
  },
  {
    slug: 'body-scrub',
    name: 'Body Scrub & Bath Ritual',
    shortTitle: 'Body Scrub',
    category: 'Skin & Body',
    image: '/images/hydrotherapy-bath-chamber-ballari.webp',
    imageAlt:
      'Private twin hydrotherapy and bath ritual chamber with golden arched alcoves and marble tiling at Kalyani Spa Ballari',
    shortDescription:
      'Gentle full-body exfoliation paired with serene bathing facilities to lift dullness and reveal velvety-soft skin.',
    overview:
      'Our Body Scrub ritual refreshes tired skin through careful, soothing exfoliation inside our dedicated bath suite in Ballari. Dull surface texture is gently polished away to reveal smoother, refreshed skin that pairs beautifully with any massage.',
    benefits: [
      'Gently buffs away dry, dull surface skin for smoother texture',
      'Leaves skin luminous, soft, and primed for hydration',
      'Refreshes circulation with gentle circular application',
      'Wonderful standalone refresh or prelude to full body massage',
    ],
    experienceSteps: [
      'Skin sensitivity check to ensure gentle exfoliation comfort',
      'Even, soothing scrub application with rhythmic hand strokes',
      'Warm rinse to leave skin clean and comforted',
      'Light moisturizing finish to seal in lasting softness',
    ],
    idealFor: [
      'Pre-occasion glow and seasonal skincare renewal',
      'Dry or fatigued skin needing smooth revitalization',
      'Pairing seamlessly with Swedish or Aromatherapy Massage',
    ],
    seoTitle: 'Body Scrub Treatment in Ballari | Kalyani Spa',
    seoDescription:
      'Refresh dull skin with a gentle luxury body scrub and bath ritual at Kalyani Spa in Ballari, Karnataka.',
    popular: true,
  },
  {
    slug: 'facial-treatment',
    name: 'Facial Treatment',
    shortTitle: 'Facial Treatment',
    category: 'Skin & Body',
    image: '/images/facial-treatment-spa-room-ballari.webp',
    imageAlt:
      'Private treatment suite featuring twin therapy beds, facial steamer, and warm gold wall framing at Kalyani Spa Ballari',
    shortDescription:
      'Calm, hydrating facial care designed to cleanse gently, soften facial tension, and revive your natural healthy radiance.',
    overview:
      'At Kalyani Spa, facial care is treated as a quiet restorative ritual. Careful cleansing, warm gentle steam, delicate facial massage, and soothing hydration work harmoniously to refresh fatigued skin while softening tension across the brow, temples, and jawline.',
    benefits: [
      'Gently refreshes complexion clarity and natural softness',
      'Calming facial touch eases jaw and eye-area fatigue',
      'Restores comfortable hydration suited to warm weather',
      'Performed in serene, softly lit treatment surroundings',
    ],
    experienceSteps: [
      'Skin comfort conversation to match gentle care appropriately',
      'Calm cleansing and warm steam towel preparation',
      'Soothing facial massage across face and neck',
      'Restorative mask pause and lightweight hydrating finish',
    ],
    idealFor: [
      'Sun-stressed or travel-weary skin needing gentle hydration',
      'Special celebrations and calm self-care afternoons',
      'Guests pairing facial renewal with body relaxation therapies',
    ],
    seoTitle: 'Facial Treatment in Ballari | Kalyani Spa',
    seoDescription:
      'Restore natural skin radiance with a soothing facial treatment at Kalyani Spa, a serene wellness centre in Ballari, Karnataka.',
    popular: true,
  },
  {
    slug: 'couple-spa-packages',
    name: 'Couple Spa Packages',
    shortTitle: 'Couple Spa',
    category: 'Holistic & Couples',
    image: '/images/couple-massage-room-buddha-ballari.webp',
    imageAlt:
      'Twin couple spa suite with warm lighting, serene Buddha wall art, and neatly dressed massage beds at Kalyani Spa Ballari',
    shortDescription:
      'Shared moments of calm designed for two â€” enjoy side-by-side relaxation treatments in a tranquil twin suite.',
    overview:
      'Celebrate anniversaries, quiet weekends, or meaningful time together with our Couple Spa experience in Ballari. Choose from relaxing massages, gentle body scrubs, or facial rituals coordinated side by side in our peaceful twin therapy room.',
    benefits: [
      'Coordinated side-by-side wellness rituals for two guests',
      'Private, peaceful ambience tailored for calm connection',
      'Flexible ritual combinations based on each guestâ€™s preference',
      'Simple advance booking via Call or WhatsApp',
    ],
    experienceSteps: [
      'Advance scheduling to reserve twin-suite availability',
      'Individual aroma and pressure preferences for each guest',
      'Synchronized relaxation session in serene surroundings',
      'Unhurried transition back into your day together',
    ],
    idealFor: [
      'Anniversaries, birthdays, and thoughtful shared gifts',
      'Couples seeking calm quality time at a luxury spa in Ballari',
      'Weekend retreats away from daily schedules',
    ],
    seoTitle: 'Couple Spa in Ballari | Kalyani Spa',
    seoDescription:
      'Enjoy peaceful side-by-side couple spa rituals inside our twin suite at Kalyani Spa in Ballari, Karnataka.',
  },
  {
    slug: 'relaxation-therapy',
    name: 'Relaxation Therapy',
    shortTitle: 'Relaxation Therapy',
    category: 'Holistic & Couples',
    image: '/images/rose-petal-wellness-decor-ballari.webp',
    imageAlt:
      'Two brass urli bowls filled with fresh rose petals beside green foliage and river pebbles at Kalyani Spa Ballari',
    shortDescription:
      'Gentle, unhurried restorative bodywork created for mental stillness, quiet breathing, and deep nervous-system rest.',
    overview:
      'When your mind feels crowded and energy runs low, Relaxation Therapy offers a hushed sanctuary to slow completely down. Flowing, feather-light touch centers on the head, neck, shoulders, and back to encourage tranquil stillness from within.',
    benefits: [
      'Encourages deep mental calm and slower, steadier breathing',
      'Gentle comforting pace ideal for sensitive or fatigued guests',
      'Softens everyday tension around neck, temples, and shoulders',
      'Creates restorative space at our Ballari wellness centre',
    ],
    experienceSteps: [
      'Calm arrival settle-in inside softly lit quiet surroundings',
      'Unrushed shoulder, neck, and upper-back release',
      'Gentle soothing head and temple pressure',
      'Peaceful closing moment before resuming your schedule',
    ],
    idealFor: [
      'High-stress weeks and mental overwhelm',
      'Guests who prefer ultra-gentle soothing touch',
      'Anyone seeking serene wellness care in Ballari, Karnataka',
    ],
    seoTitle: 'Relaxation Therapy in Ballari | Kalyani Spa',
    seoDescription:
      'Pause, breathe, and restore stillness with gentle relaxation therapy at Kalyani Spa wellness centre in Ballari, Karnataka.',
  },
];

export const getServiceBySlug = (slug?: string) =>
  spaServices.find((service) => service.slug === slug);

export const getPopularServices = () =>
  spaServices.filter((service) => service.popular);
