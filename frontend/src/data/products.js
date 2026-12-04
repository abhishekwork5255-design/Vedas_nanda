/**
 * Official Product Catalogue for Vedas Ananda (Static Data — No Database Required)
 * Reflects all 6 Therapeutic Divisions from the Official Product Reference + Aanand Ved Shakti Oil
 */
export const PRODUCT_CATEGORIES = [
  'All',
  'Diabetic Care',
  'Gut & Detox',
  "Men's Vitality",
  "Women's Care",
  'Skin & Thyroid',
];

export const PRODUCTS = [
  {
    id: 'sug-kawach',
    name: 'Sug Kawach',
    subtitle: 'शुग कवच • Natural Diabetes Care (Capsules & Powder)',
    category: 'Diabetic Care',
    division: 'Diabetic & Glucose Care',
    price: 2399,
    mrp: 2399,
    packSize: '120 Capsules / 240 g Powder',
    variants: [
      { label: '120 Capsules', price: 2399 },
      { label: '240 Gram Powder', price: 2399 },
    ],
    badge: 'Diabetic Care',
    image: '/images/sug-kawach.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80',
    keyHerbs: ['Gudmar', 'Jamun Seed', 'Karela', 'Vijaysar', 'Neem', 'Fenugreek'],
    shortDescription:
      'Our flagship natural diabetes care formulation available in both convenient 120-capsule packs and 240 g herbal powder—crafted to regulate blood sugar levels naturally and support pancreatic health.',
    benefits: [
      'Regulates blood sugar and supports natural glucose control',
      'Nourishes healthy pancreatic function and insulin sensitivity',
      'Boosts daily metabolic energy and reduces sugar cravings',
      'Available in both 120 Capsules & 240 Gram Herbal Powder',
    ],
    dosage:
      'Capsules: 1–2 capsules twice daily 30 minutes before meals with lukewarm water. Powder: 1 teaspoon twice daily with lukewarm water.',
    ingredientsDetail:
      'Classical glucose-balancing botanicals including Gudmar (Gymnema sylvestre), Jamun Seed, Karela, Vijaysar, Giloy, Methi, and Triphala — prepared under GMP & FSSAI standards (Mfg. Lic. No. 10019051002901).',
  },
  {
    id: 'v-detox-agni',
    name: 'V-Detox Agni',
    subtitle: 'वी-डिटॉक्स अग्नि • Herbal Detox & Immunity Blend',
    category: 'Gut & Detox',
    division: 'Abdominal, Gut & Liver Detox',
    price: 2399,
    mrp: 2399,
    packSize: '60 Capsules / 150 g Powder',
    variants: [
      { label: '60 Capsules', price: 2399 },
      { label: '150 Gram Powder', price: 2399 },
    ],
    badge: 'FSSAI Certified',
    image: '/images/v-detox-agni.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80',
    keyHerbs: [
      'Moringa Leaf (50 mg)',
      'Curry Leaf (25 mg)',
      'Drumstick Powder (15 mg)',
      'Pippali (15 mg)',
    ],
    shortDescription:
      'Combines Moringa Leaf (Sahjan), Curry Leaf (Kadi Patta), Drumstick Powder, and Pippali (Long Pepper) to stimulate digestive fire (Agni), cleanse the gut, and support liver metabolism.',
    benefits: [
      'Deep gut detox & cleanse to clear accumulated toxins',
      'Stimulates digestive fire (Agni) and relieves bloating',
      'Supports healthy liver function, metabolism & weight balance',
      'Rich in natural plant antioxidants — 60 Capsules or 150 g Powder',
    ],
    dosage:
      'Take 1 teaspoon (powder) or 1–2 capsules once daily with lukewarm water as directed.',
    ingredientsDetail:
      'Per serving composition: Moringa Leaf (Sahjan) 50 mg, Curry Leaf (Kadi Patta) 25 mg, Drumstick (Sahjan) Powder 15 mg, Pippali (Long Pepper) 15 mg.',
  },
  {
    id: 'ojas-supreme',
    name: 'Ojas Supreme',
    subtitle: "ओजस सुप्रीम • Men's Wellness & Holistic Vitality",
    category: "Men's Vitality",
    division: "Men's Wellness & Vitality",
    price: 1899,
    mrp: 3299,
    packSize: '30 / 60 Capsules & 240 g Powder',
    variants: [
      { label: '30 Capsules', price: 1899 },
      { label: '60 Capsules', price: 3299 },
      { label: '240 Gram Powder', price: 3299 },
    ],
    badge: 'Bestseller Rasayana',
    image: '/images/ojes-supreme.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80',
    keyHerbs: [
      'Ashwagandha (300 mg)',
      'Vidarikand (200 mg)',
      'Kaunch Beej (200 mg)',
      'Safed Musli (150 mg)',
      'Shilajit (50 mg)',
    ],
    shortDescription:
      'Premium Ayurvedic Rasayana crafted to restore physical vigor, stamina, immunity, and healthy hemoglobin levels—available in 30-capsule, 60-capsule, and 240 g powder packs.',
    benefits: [
      'Regulates vitality, enhances physical vigor, and supports longevity',
      'Helps increase blood & hemoglobin levels and reduces fatigue',
      'Supports healthy weight gain, stamina, and muscle strength',
      'Enriched with 10 classical Rasayana herbs for holistic wellness',
    ],
    dosage:
      'Take 1–2 capsules or 1 teaspoon powder twice daily after meals with warm milk or water.',
    ingredientsDetail:
      'Per 240g base composition: Ashwagandha (300 mg), Vidarikand (200 mg), Kaunch Beej (200 mg), Safed Musli (150 mg), Dalchini (100 mg), Shilajit (50 mg), Gudmar (50 mg), Amla (50 mg), Brahmi (50 mg), Gokshura (50 mg).',
  },
  {
    id: 'ova-care-powder',
    name: 'Ova Care Powder',
    subtitle: 'ओवा केयर • Natural Support for PCOD & Hormonal Balance',
    category: "Women's Care",
    division: "Women's Hormonal Care",
    price: 3299,
    mrp: 3299,
    packSize: '100 Gram Pack',
    variants: [{ label: '100 Gram Powder', price: 3299 }],
    badge: "Women's Wellness",
    image: '/images/ova-care.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80',
    keyHerbs: ['Ashwagandha', 'Vidarikand', 'Safed Musli', 'Brahmi', 'Amla', 'Gokshura'],
    shortDescription:
      'A specialized Ayurvedic formulation designed for natural PCOD management—gently balancing female hormones, regulating menstrual cycles, and supporting ovarian health without synthetic additives.',
    benefits: [
      'Naturally balances female endocrine & reproductive hormones',
      'Helps regulate irregular menstrual cycles gently',
      'Supports ovarian health and natural fertility wellness',
      'Improves overall metabolic wellness without synthetic additives',
    ],
    dosage:
      'Mix 1 teaspoon (4 g) daily in lukewarm water or milk after meals, or as guided by our Ayurvedic wellness advisor.',
    ingredientsDetail:
      'Ashwagandha (300 mg), Vidarikand (200 mg), Kaunch Beej (200 mg), Safed Musli (150 mg), Dalchini (100 mg), Shilajit (50 mg), Gudmar (50 mg), Amla (50 mg), Brahmi (50 mg), Gokshura (50 mg).',
  },
  {
    id: 'swarn-kanti-lep',
    name: 'Swarn Kanti Lep',
    subtitle: 'स्वर्ण कांति लेप • Traditional Botanical Skin Care Pack',
    category: 'Skin & Thyroid',
    division: 'Herbal Beauty & Skin Care',
    price: 2399,
    mrp: 2399,
    packSize: '105 Gram Pack',
    variants: [{ label: '105 Gram Lep Pack', price: 2399 }],
    badge: 'Herbal Skin Glow',
    image: '/images/swarn-kanti-lep.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1611073615830-9f76902c10fe?auto=format&fit=crop&w=900&q=80',
    keyHerbs: ['Turmeric (300 mg)', 'Licorice (200 mg)', 'Manjistha (150 mg)', 'Sandalwood', 'Rose'],
    shortDescription:
      'Pure herbal facial & skin care lep blending Curcuma longa (Turmeric), Licorice, Manjistha, Sandalwood, Neem, Aloe Vera, Rose, and Multani Mitti to cleanse, nourish, and brighten naturally.',
    benefits: [
      'Deeply cleanses pores and imparts a natural golden radiance',
      'Helps fade blemishes and calm uneven skin tone',
      'Nourishes skin with cooling Sandalwood, Rose & Aloe Vera',
      '100% pure botanical lep — zero synthetic bleach or parabens',
    ],
    dosage:
      'Mix 1–2 teaspoons of Swarn Kanti Lep with rose water, raw milk, or aloe gel into a smooth paste; apply evenly for 15 minutes and rinse gently.',
    ingredientsDetail:
      'Curcuma longa / Turmeric (300 mg), Glycyrrhiza glabra / Licorice (200 mg), Rubia cordifolia / Manjistha (150 mg), Safed Musli (150 mg), Ashwagandha (50 mg), Sandalwood / Rakta Chandan (20 mg), Chandan (15 mg), Neem & Aloe Vera (15 mg), Amla (15 mg), Rose (15 mg), Multani Mitti (5 mg).',
  },
  {
    id: 'thyrox-powder',
    name: 'Thyrox Powder',
    subtitle: 'थायरॉक्स पाउडर • 11-Herb Metabolic & Thyroid Balance',
    category: 'Skin & Thyroid',
    division: 'Metabolic & Thyroid Balance',
    price: 2399,
    mrp: 2399,
    packSize: '150 Gram Jar',
    variants: [{ label: '150 Gram Powder', price: 2399 }],
    badge: '11-Herb Blend',
    image: '/images/thyrox-powder.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?auto=format&fit=crop&w=900&q=80',
    keyHerbs: ['Moringa Leaf', 'Guggul (20 mg)', 'Triphala (20 mg)', 'Giloy (20 mg)', 'Punarnava (20 mg)'],
    shortDescription:
      'Potent composition of 11 traditional Ayurvedic herbs uniting Moringa Leaf, Curry Leaf, Pippali, Triphala, Giloy, Guggul, Trikatu, Punarnava, Ginger, and Black Pepper for metabolic & thyroid balance.',
    benefits: [
      'Supports healthy thyroid function and metabolic equilibrium',
      'Stimulates digestive fire (Agni) & aids healthy weight balance',
      'Promotes deep gut detoxification with Triphala & Punarnava',
      'Rich in natural antioxidants for sustained immune resilience',
    ],
    dosage:
      'Take 1 teaspoon (4 g) once daily with lukewarm water, or as advised by an Ayurvedic practitioner.',
    ingredientsDetail:
      'Moringa Leaf (50 mg), Curry Leaf (25 mg), Drumstick Powder (15 mg), Pippali (15 mg), plus 20 mg each of Triphala, Giloy (Guduchi), Guggul, Trikatu, Punarnava, Ginger (Adrak), and Black Pepper (Kali Mirch).',
  },
  {
    id: 'aanand-ved-shakti-oil',
    name: 'Aanand Ved Shakti Oil',
    subtitle: 'आनंद वेद शक्ति तैल • Pure Herbal Muscle Tonic (External Use)',
    category: "Men's Vitality",
    division: "Men's Wellness & Vitality",
    price: 1999,
    mrp: 1999,
    packSize: '20 ml Bottle',
    variants: [{ label: '20 ml Bottle', price: 1999 }],
    badge: 'External Use Only',
    image: '/images/aanand-ved-shakti-oil.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=900&q=80',
    keyHerbs: ['Ashwagandha Taila', 'Malkangni', 'Jaiphal', 'Lavang (Clove)', 'Til Taila'],
    shortDescription:
      'Pure herbal topical muscle tonic formulated for men to support improved stamina, vitality, and enhanced performance through classical Ayurvedic oil infusion.',
    benefits: [
      'Supports improved stamina and sustained male vitality',
      'Acts as a nourishing herbal muscle tonic for men',
      'Helps enhance performance and localized tone',
      '100% pure herbal formulation — for external use only',
    ],
    dosage:
      'For external use only. Gently massage 4–6 drops onto the target area with clean hands once or twice daily, preferably at bedtime.',
    ingredientsDetail:
      'Ashwagandha (Withania somnifera), Jyotishmati (Malkangni), Jatiphala (Nutmeg), Lavanga (Clove Bud), Dalchini (Cinnamon), Shatavari, infused in cold-pressed Sesame Oil.',
  },
];
