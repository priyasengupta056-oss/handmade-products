import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  // --- CATEGORY 1: Stationery & Cards (6 items) ---
  {
    id: 'KK-ST-01',
    title: 'Botanical Press & Gold Leaf Ephemera Journal Set',
    category: 'Stationery & Cards',
    priceUSD: 85,
    priceINR: 7100,
    images: [
      '/assets/aistudio/IMG_2651_8a60e8f6.jpeg',
      '/src/assets/images/bengali_kantha_stationery_1797406887565.jpg'
    ],
    story: 'Handcrafted in Bengal with traditional Kantha hand-stitching on the spine, using recycled cotton rag pulp infused with Himalayan flora and finished with hand-stamped gold leaf.',
    materials: ['100% Cotton Handloom Paper', 'Kantha Cotton Thread', '24k Gold Leaf'],
    dimensions: '21cm × 15cm × 2.5cm',
    weight: '420g',
    shippingInfo: 'Shipped in recycled archival cotton pouch with certificate of provenance.',
    careInstructions: 'Keep away from direct humid moisture. Store flat in dry shade.',
    status: 'available',
    createdAt: '2026-12-01',
    artisanName: 'Ananya Sen',
    region: 'Santiniketan, West Bengal'
  },
  {
    id: 'KK-ST-02',
    title: 'Indigo Resist-Dyed Silk Bound Poetry Codex',
    category: 'Stationery & Cards',
    priceUSD: 95,
    priceINR: 7900,
    images: [
      '/src/assets/images/phone_photo_notebook_1797406278447.jpg',
      '/src/assets/images/bengali_kantha_stationery_1797406887565.jpg'
    ],
    story: 'Covered in genuine hand-spun Ahimsa silk dyed in natural indigo vats using ancient block-printing blocks. Contains 160 deckle-edged pages of handmade linen paper.',
    materials: ['Ahimsa Silk', 'Natural Indigo Vat Dyes', 'Handmade Linen Paper'],
    dimensions: '24cm × 18cm × 3cm',
    weight: '550g',
    shippingInfo: 'Shipped in custom cotton sleeve with handwritten artisan note.',
    careInstructions: 'Keep away from direct sunlight.',
    status: 'available',
    createdAt: '2026-12-04',
    artisanName: 'Ismail Khatri',
    region: 'Kutch, Gujarat'
  },
  {
    id: 'KK-ST-03',
    title: 'Monsoon Herbarium Pressed Flower Note Cards (Pack of 6)',
    category: 'Stationery & Cards',
    priceUSD: 45,
    priceINR: 3750,
    images: [
      '/src/assets/images/phone_photo_stationery_1797406277546.jpg',
      '/src/assets/images/bengali_kantha_stationery_1797406887565.jpg'
    ],
    story: 'Six unique greeting cards featuring wild marigold, jasmine, and eucalyptus pressed during the Bengal monsoon with burgundy sealing wax.',
    materials: ['Handmade Mulberry Paper', 'Wild Botanical Pressings'],
    dimensions: '15cm × 10cm each',
    weight: '180g',
    shippingInfo: 'Packaged in a rigid kraft presentation envelope.',
    careInstructions: 'Store in dry storage box.',
    status: 'available',
    createdAt: '2026-12-08',
    artisanName: 'Ananya Sen',
    region: 'Santiniketan, West Bengal'
  },
  {
    id: 'KK-ST-04',
    title: 'Kashi Calligraphy Ledger with Brass Clasp',
    category: 'Stationery & Cards',
    priceUSD: 110,
    priceINR: 9200,
    images: [
      '/src/assets/images/bengali_artisan_hands_1797406887635.jpg',
      '/src/assets/images/bengali_kantha_stationery_1797406887565.jpg'
    ],
    story: 'A magnificent heavy-bound journal featuring vintage brass hardware cast by traditional metalworkers on the ghats of Varanasi.',
    materials: ['Handmade Cotton Rag Paper', 'Cast Brass Hardware'],
    dimensions: '28cm × 20cm × 4cm',
    weight: '850g',
    shippingInfo: 'Gift-wrapped in mulberry tissue with custom twine knot.',
    careInstructions: 'Condition brass clasp with dry flannel cloth.',
    status: 'available',
    createdAt: '2026-12-10',
    artisanName: 'Pandit Shastri Guild',
    region: 'Varanasi, Uttar Pradesh'
  },
  {
    id: 'KK-ST-05',
    title: 'Marigold Botanical Postcard Folio (Set of 12)',
    category: 'Stationery & Cards',
    priceUSD: 55,
    priceINR: 4600,
    images: [
      '/src/assets/images/phone_photo_stationery_1797406277546.jpg',
      '/src/assets/images/phone_photo_notebook_1797406278447.jpg'
    ],
    story: 'Twelve frameable postcards showcasing archival botanical illustrations hand-printed with organic plant inks.',
    materials: ['Organic Plant Inks', 'Vintage Heavy Paper Stock'],
    dimensions: '18cm × 12cm',
    weight: '220g',
    shippingInfo: 'Shipped in protective cardboard folio case.',
    careInstructions: 'Keep dry.',
    status: 'sold',
    createdAt: '2026-11-15',
    artisanName: 'Meera & Team',
    region: 'Jaipur, Rajasthan'
  },

  // --- CATEGORY 2: Sculptural Candles (6 items) ---
  {
    id: 'KK-SC-01',
    title: 'Bankura Terracotta & Saporous Soy Candle',
    category: 'Sculptural Candles',
    priceUSD: 68,
    priceINR: 5650,
    images: [
      '/src/assets/images/bengali_terracotta_candle_1797406888361.jpg',
      '/src/assets/images/phone_photo_candle_1797406278020.jpg'
    ],
    story: 'Poured by hand in Bankura using organic soy wax scented with sandalwood and saffron, paired alongside an authentic terracotta horse figurine.',
    materials: ['Pure Soy Wax', 'Bankura Terracotta', 'Cotton Wick', 'Sandalwood & Saffron Oils'],
    dimensions: '10cm diameter × 12cm height',
    weight: '680g',
    shippingInfo: 'Wrapped in handmade mulberry tissue and cushioned in honeycomb wrap.',
    careInstructions: 'Trim wick to 5mm before every burn.',
    status: 'available',
    createdAt: '2026-12-02',
    artisanName: 'Debabrata Pal',
    region: 'Bankura, West Bengal'
  },
  {
    id: 'KK-SC-02',
    title: 'Monolith Sandalwood & Amber Sculptural Wax',
    category: 'Sculptural Candles',
    priceUSD: 78,
    priceINR: 6500,
    images: [
      '/src/assets/images/phone_photo_candle_1797406278020.jpg',
      '/src/assets/images/bengali_terracotta_candle_1797406888361.jpg'
    ],
    story: 'A striking architectural pillar candle inspired by ancient temple geometry. Hand-sculpted in soy and beeswax blend.',
    materials: ['Soy & Beeswax Blend', 'Mysore Sandalwood Resin'],
    dimensions: '14cm height × 9cm width',
    weight: '720g',
    shippingInfo: 'Packaged in rigid kraft presentation box.',
    careInstructions: 'Place on heat-resistant ceramic plate.',
    status: 'available',
    createdAt: '2026-12-05',
    artisanName: 'Radha & Co.',
    region: 'Mysore, Karnataka'
  },
  {
    id: 'KK-SC-03',
    title: 'Jasmine Rain Ceramic Tumbler Candle',
    category: 'Sculptural Candles',
    priceUSD: 62,
    priceINR: 5150,
    images: [
      '/src/assets/images/phone_photo_candle_1797406278020.jpg',
      '/src/assets/images/bengali_terracotta_candle_1797406888361.jpg'
    ],
    story: 'Hand-thrown ceramic cup finished in reactive cream glaze, filled with clean soy wax infused with Madurai night-blooming jasmine.',
    materials: ['Stoneware Ceramic', 'Soy Wax', 'Madurai Jasmine Absolute'],
    dimensions: '8cm diameter × 9cm height',
    weight: '520g',
    shippingInfo: 'Packaged in corrugated artisanal gift box.',
    careInstructions: 'Allow wax pool to reach edges.',
    status: 'available',
    createdAt: '2026-12-07',
    artisanName: 'Kavita Potter',
    region: 'Auroville, Tamil Nadu'
  },
  {
    id: 'KK-SC-04',
    title: 'Saffron & Spun Honey Honeycomb Pillar',
    category: 'Sculptural Candles',
    priceUSD: 85,
    priceINR: 7100,
    images: [
      '/src/assets/images/bengali_terracotta_candle_1797406888361.jpg',
      '/src/assets/images/phone_photo_candle_1797406278020.jpg'
    ],
    story: 'Crafted from 100% pure Himalayan beeswax infused with Kashmiri saffron threads and raw wild honey.',
    materials: ['Pure Himalayan Beeswax', 'Kashmiri Saffron'],
    dimensions: '16cm height × 7cm width',
    weight: '600g',
    shippingInfo: 'Shipped in protective linen pouch.',
    careInstructions: 'Keep away from drafts.',
    status: 'available',
    createdAt: '2026-12-09',
    artisanName: 'Himalayan Hive Collective',
    region: 'Kullu, Himachal Pradesh'
  },
  {
    id: 'KK-SC-05',
    title: 'Lotus Pond Floating Wax Bowl with Brass Diya Wick',
    category: 'Sculptural Candles',
    priceUSD: 72,
    priceINR: 6000,
    images: [
      '/src/assets/images/phone_photo_candle_1797406278020.jpg',
      '/src/assets/images/bengali_terracotta_candle_1797406888361.jpg'
    ],
    story: 'A hand-hammered brass bowl holding floating lotus-shaped soy wax candles scented with lotus essence.',
    materials: ['Hammered Brass Bowl', 'Soy Wax Lotus Floaters'],
    dimensions: '18cm diameter bowl',
    weight: '750g',
    shippingInfo: 'Boxed in handmade textured paper carton.',
    careInstructions: 'Float in water before lighting.',
    status: 'sold',
    createdAt: '2026-11-20',
    artisanName: 'Ramesh Metalworker',
    region: 'Moradabad, Uttar Pradesh'
  },

  // --- CATEGORY 3: Jewellery & Art (6 items) ---
  {
    id: 'KK-JW-01',
    title: 'Marigold Temple Brass Jhumkas & Kemp Cuff Set',
    category: 'Jewellery & Art',
    priceUSD: 210,
    priceINR: 17500,
    images: [
      '/src/assets/images/indian_brass_jewellery_1797406886687.jpg',
      '/src/assets/images/phone_photo_jewellery_1797406277732.jpg'
    ],
    story: 'Handcrafted temple brass jhumka earrings and kemp stone cuff resting upon marigold petals, capturing the celebratory warmth of traditional Indian artistry.',
    materials: ['Traditional Bell Metal', '24k Gold Foil', 'Uncut Kemp Rubies', 'Freshwater Pearls'],
    dimensions: 'Adjustable cuff; Jhumka 5cm',
    weight: '145g',
    shippingInfo: 'Presented in a hand-carved teak wood box lined with raw mulberry silk.',
    careInstructions: 'Avoid perfumes and water immersion.',
    status: 'available',
    createdAt: '2026-12-03',
    artisanName: 'Kishore Soni',
    region: 'Udaipur, Rajasthan'
  },
  {
    id: 'KK-JW-02',
    title: 'Raw Silver Moon Goddess Pendant & Choker',
    category: 'Jewellery & Art',
    priceUSD: 165,
    priceINR: 13800,
    images: [
      '/src/assets/images/phone_photo_jewellery_1797406277732.jpg',
      '/src/assets/images/indian_brass_jewellery_1797406886687.jpg'
    ],
    story: 'Hand-forged in recycled 92.5 sterling silver with a lunar crescent motif embracing a raw uncut moonstone.',
    materials: ['Recycled 92.5 Sterling Silver', 'Natural Rainbow Moonstone'],
    dimensions: 'Pendant: 4cm × 3cm',
    weight: '65g',
    shippingInfo: 'Delivered in suede pouch.',
    careInstructions: 'Clean with anti-tarnish cloth.',
    status: 'available',
    createdAt: '2026-12-06',
    artisanName: 'Subrata Silversmith',
    region: 'Santiniketan, West Bengal'
  },
  {
    id: 'KK-JW-03',
    title: 'Kundan Polki Antique Lotus Jhumka Earrings',
    category: 'Jewellery & Art',
    priceUSD: 185,
    priceINR: 15400,
    images: [
      '/src/assets/images/indian_brass_jewellery_1797406886687.jpg',
      '/src/assets/images/phone_photo_jewellery_1797406277732.jpg'
    ],
    story: 'Traditional handcrafted jhumkas featuring uncut polki glass stones set in gold-plated silver alloy.',
    materials: ['Gold-Plated Silver Alloy', 'Polki Stones'],
    dimensions: '5cm length',
    weight: '45g pair',
    shippingInfo: 'Packaged in velvet storage box.',
    careInstructions: 'Store in airtight pouch.',
    status: 'available',
    createdAt: '2026-12-08',
    artisanName: 'Udaipur Kundan Masters',
    region: 'Jaipur, Rajasthan'
  },
  {
    id: 'KK-JW-04',
    title: 'Sacred Banyan Leaf Etched Brass Bookmark & Pin',
    category: 'Jewellery & Art',
    priceUSD: 48,
    priceINR: 4000,
    images: [
      '/src/assets/images/phone_photo_jewellery_1797406277732.jpg',
      '/src/assets/images/indian_brass_jewellery_1797406886687.jpg'
    ],
    story: 'Solid brass bookmark acid-etched with intricate banyan leaf venation and sacred geometry motifs.',
    materials: ['Solid Etched Brass', 'Raw Silk Tassel'],
    dimensions: '14cm × 4cm',
    weight: '35g',
    shippingInfo: 'Shipped in botanical card sleeve.',
    careInstructions: 'Polish with dry cloth.',
    status: 'available',
    createdAt: '2026-12-11',
    artisanName: 'Metalcraft Guild',
    region: 'Chennai, Tamil Nadu'
  },
  {
    id: 'KK-JW-05',
    title: 'Raw Emerald & Oxidized Silver Serpent Ring',
    category: 'Jewellery & Art',
    priceUSD: 140,
    priceINR: 11700,
    images: [
      '/src/assets/images/indian_brass_jewellery_1797406886687.jpg',
      '/src/assets/images/phone_photo_jewellery_1797406277732.jpg'
    ],
    story: 'Hand-carved oxidized sterling silver ring cradling a raw unpolished Zambian emerald crystal.',
    materials: ['Oxidized Sterling Silver', 'Raw Zambian Emerald'],
    dimensions: 'Adjustable band',
    weight: '18g',
    shippingInfo: 'Delivered in black linen pouch.',
    careInstructions: 'Avoid harsh soaps.',
    status: 'sold',
    createdAt: '2026-11-18',
    artisanName: 'Jaipur Silver Studio',
    region: 'Jaipur, Rajasthan'
  },

  // --- CATEGORY 4: Curated Gift Sets (5 items) ---
  {
    id: 'KK-GS-01',
    title: 'The Bengali Festive Blessing Gift Chest',
    category: 'Curated Gift Sets',
    priceUSD: 295,
    priceINR: 24500,
    images: [
      '/src/assets/images/bengali_gift_chest_1797406888324.jpg',
      '/src/assets/images/phone_photo_giftset_1797406278187.jpg'
    ],
    story: 'A magnificent wooden gift chest tied with raw silk ribbon, accompanied by handwritten calligraphy greeting cards, brass diyas, and marigold blessings.',
    materials: ['Hand-Carved Wooden Chest', 'Brass Diyas', 'Raw Silk Ribbon', 'Calligraphy Card'],
    dimensions: '28cm × 22cm × 10cm',
    weight: '1.8kg',
    shippingInfo: 'Double-boxed with insured international courier delivery.',
    careInstructions: 'Polish brass with dry cloth.',
    status: 'available',
    createdAt: '2026-12-03',
    artisanName: 'Collective Kora & Katha',
    region: 'Pan-India Artisans'
  },
  {
    id: 'KK-GS-02',
    title: 'The Monsoon Tea & Manuscript Cask Set',
    category: 'Curated Gift Sets',
    priceUSD: 240,
    priceINR: 19900,
    images: [
      '/src/assets/images/phone_photo_giftset_1797406278187.jpg',
      '/src/assets/images/bengali_gift_chest_1797406888324.jpg'
    ],
    story: 'Organic first-flush Darjeeling white tea in a brass tea canister, handmade ceramic matcha bowl, and hand-bound botanical journal.',
    materials: ['Handmade Ceramics', 'Hammered Brass', 'Organic Loose Leaf Tea'],
    dimensions: '30cm × 25cm × 12cm',
    weight: '2.1kg',
    shippingInfo: 'Insured international parcel with tracking.',
    careInstructions: 'Store tea in airtight canister.',
    status: 'available',
    createdAt: '2026-12-06',
    artisanName: 'Himalayan Craft Guild',
    region: 'Darjeeling, West Bengal'
  },
  {
    id: 'KK-GS-03',
    title: 'The Royal Jaipur Correspondence Chest',
    category: 'Curated Gift Sets',
    priceUSD: 215,
    priceINR: 17900,
    images: [
      '/src/assets/images/bengali_gift_chest_1797406888324.jpg',
      '/src/assets/images/phone_photo_giftset_1797406278187.jpg'
    ],
    story: 'Handmade rag paper stationery, bottled walnut ink, a glass calligraphy nib pen, handmade sealing wax sticks, and a brass stamp seal.',
    materials: ['Mango Wood Box', 'Cotton Rag Stationery', 'Glass Pen'],
    dimensions: '25cm × 18cm × 8cm',
    weight: '1.4kg',
    shippingInfo: 'Securely packed.',
    careInstructions: 'Clean glass nib after use.',
    status: 'available',
    createdAt: '2026-12-09',
    artisanName: 'Jaipur Stationery Guild',
    region: 'Jaipur, Rajasthan'
  },
  {
    id: 'KK-GS-04',
    title: 'The Sanctuary Scent & Stone Meditation Box',
    category: 'Curated Gift Sets',
    priceUSD: 180,
    priceINR: 15000,
    images: [
      '/src/assets/images/phone_photo_giftset_1797406278187.jpg',
      '/src/assets/images/bengali_gift_chest_1797406888324.jpg'
    ],
    story: 'Curated for mindful pause: sculptural soy candles, a raw selenite crystal wand, and a ceramic incense holder with sandalwood cones.',
    materials: ['Pure Soy Wax', 'Raw Selenite Crystal', 'Sandalwood Cones'],
    dimensions: '22cm × 22cm × 9cm',
    weight: '1.5kg',
    shippingInfo: 'Gift boxed with raw silk ribbon.',
    careInstructions: 'Keep crystals away from prolonged water.',
    status: 'available',
    createdAt: '2026-12-11',
    artisanName: 'Auroville Wellness Atelier',
    region: 'Puducherry, India'
  },
  {
    id: 'KK-GS-05',
    title: 'The Bengal Terracotta & Jasmine Evening Set',
    category: 'Curated Gift Sets',
    priceUSD: 195,
    priceINR: 16200,
    images: [
      '/src/assets/images/bengali_gift_chest_1797406888324.jpg',
      '/src/assets/images/phone_photo_giftset_1797406278187.jpg'
    ],
    story: 'Terracotta candle vessels, hand-loomed tussar silk table runner, and dried botanical potpourri infused with night jasmine oil.',
    materials: ['Unglazed Terracotta', 'Tussar Silk', 'Potpourri'],
    dimensions: '32cm × 20cm × 10cm',
    weight: '1.7kg',
    shippingInfo: 'Dispatched in reinforced archival carton.',
    careInstructions: 'Hand wash silk runner in cold water.',
    status: 'sold',
    createdAt: '2026-11-10',
    artisanName: 'Bankura Artisans',
    region: 'Bankura, West Bengal'
  }
];
