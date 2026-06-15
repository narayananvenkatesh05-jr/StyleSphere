import { Product, InstagramStore } from '../types';

export const products: Product[] = [
  // --- Women's Wear ---
  {
    id: 'w1',
    brand: 'Label Ritu Kumar',
    title: 'Aari Embroidered Georgette Saree',
    category: 'women',
    subCategory: 'Sarees',
    price: 18500,
    originalPrice: 22000,
    discount: 16,
    rating: 4.8,
    reviewsCount: 42,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'An exquisite hand-embroidered Georgette Saree reflecting authentic Kashmiri Aari motifs, designed for royal celebrations. Crafted from super-soft premium georgette fabric with a heavy matching blouse piece.',
    sizes: ['Free Size'],
    colors: ['Deep Lavender', 'Soft Rose'],
    tags: ['Luxury', 'Ethnic Wear', 'Saree', 'Wedding'],
    isLuxury: true
  },
  {
    id: 'w2',
    brand: 'House of Masaba',
    title: 'Blooming Lavender Organza Kurta Set',
    category: 'women',
    subCategory: 'Kurtis',
    price: 12900,
    originalPrice: 15000,
    discount: 14,
    rating: 4.9,
    reviewsCount: 31,
    images: [
      'https://images.unsplash.com/photo-1610030470298-40b6353985bf?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608748010899-18f300247112?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Lightweight organza kurta with vibrant floral prints, signature gold foil motifs, and matched with premium cotton silk straight trousers and structured scallop dupatta.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Soft Pink', 'Light Lavender'],
    tags: ['Luxury', 'Ethnic Wear', 'Kurti', 'Masaba Print', 'Co-ord Sets'],
    isLuxury: true
  },
  {
    id: 'w3',
    brand: 'Pinklay',
    title: 'Gulbahar Handblock Print Cotton Co-ord Set',
    category: 'women',
    subCategory: 'Co-ord Sets',
    price: 3600,
    originalPrice: 4500,
    discount: 20,
    rating: 4.6,
    reviewsCount: 118,
    images: [
      'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?w=800&auto=format&fit=crop&q=80'
    ],
    description: '100% premium cotton handblock printed lounge and daywear set. Features comfort-fit button-down top with airy trousers, perfectly crafted by indigenous artisans.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Lavender Floral', 'Blossom Pink'],
    tags: ['Homegrown', 'Instagram Store', 'Cotton', 'Summer', 'Co-ord Sets'],
    instagramStoreId: 'pinklay'
  },
  {
    id: 'w4',
    brand: 'The Label Life',
    title: 'Soft Pleated Crepe Evening Dress',
    category: 'women',
    subCategory: 'Western Wear',
    price: 4200,
    originalPrice: 5800,
    discount: 28,
    rating: 4.5,
    reviewsCount: 75,
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'An elegant lavender sheath evening dress featuring delicate pleating, romantic sleeves and a sleek back closure. Curated by style editors for desk-to-dinner transition.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Dusky Pink', 'Mauve Orchid'],
    tags: ['Mid-range', 'Western Wear', 'Dresses', 'Party'],
  },
  {
    id: 'w5',
    brand: 'Khara Kapas',
    title: 'Lilac Meadow Mulmul Tiered Dress',
    category: 'women',
    subCategory: 'Dresses',
    price: 8500,
    originalPrice: 9500,
    discount: 10,
    rating: 4.7,
    reviewsCount: 22,
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Airy, whimsical mulmul tiered dress with romantic puff sleeves. Lined with natural cotton, featuring subtle lace detailing and handcrafted embroidery.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Soft Lavender', 'Pure White'],
    tags: ['Homegrown', 'Instagram Store', 'Dresses', 'Organic'],
    instagramStoreId: 'kharakapas'
  },
  {
    id: 'w6',
    brand: 'StyleSphere Boutique',
    title: 'Pastel Orchid Comfort Satin Nightshirt',
    category: 'women',
    subCategory: 'Nightwear',
    price: 1899,
    originalPrice: 2999,
    discount: 37,
    rating: 4.6,
    reviewsCount: 245,
    images: [
      'https://images.unsplash.com/photo-1562572159-4ebcd318f4dd?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Ultra-luxurious silk sleepwear with contrasting white piping. Butter-smooth texture ensuring maximum pampering all night.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Orchid Pink', 'Lilac Dream'],
    tags: ['Affordable', 'Nightwear', 'Lingerie', 'Loungewear'],
  },
  {
    id: 'w7',
    brand: 'Kaka by Eliza',
    title: 'Traditional Floral Jamma Kurta',
    category: 'women',
    subCategory: 'Ethnic Wear',
    price: 5400,
    originalPrice: 6500,
    discount: 17,
    rating: 4.8,
    reviewsCount: 39,
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Charming traditional jamma inspired kurta with dainty lace attachments and floral handblock prints. Handcrafted by local artisans.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Blossom Pink', 'Ivory Mint'],
    tags: ['Homegrown', 'Instagram Store', 'Ethnic Wear', 'Handcrafted'],
    instagramStoreId: 'kakabyeliza'
  },
  {
    id: 'w8',
    brand: 'AJIO Luxe',
    title: 'Lingerie Set in Lilac Lace',
    category: 'women',
    subCategory: 'Lingerie',
    price: 3499,
    originalPrice: 4999,
    discount: 30,
    rating: 4.4,
    reviewsCount: 88,
    images: [
      'https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Delicate floral eyelash lace detailing with underwired support and breathable high-rise underwear brief.',
    sizes: ['32B', '34B', '36C', '38D'],
    colors: ['Lavender Ice', 'Classic Black'],
    tags: ['Lingerie', 'Luxury', 'Undergarments'],
  },
  {
    id: 'w9',
    brand: 'Nicobar',
    title: 'High-waist Soft Lavender Cotton Jeans',
    category: 'women',
    subCategory: 'Jeans',
    price: 3800,
    originalPrice: 4500,
    discount: 15,
    rating: 4.5,
    reviewsCount: 52,
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'An relaxed-fit structured denim silhouette produced with organic cotton and eco-friendly dye highlights.',
    sizes: ['26', '28', '30', '32'],
    colors: ['Lilac Denim', 'Soft Sand'],
    tags: ['Homegrown', 'Jeans', 'Denim', 'Organic'],
    instagramStoreId: 'nicobar'
  },

  // --- Beauty Essentials ---
  {
    id: 'b1',
    brand: 'Sephora Exclusive',
    title: 'Moisturizing Cream Eyeshadow & Gloss Palette',
    category: 'beauty',
    subCategory: 'Makeup',
    price: 4500,
    originalPrice: 5500,
    discount: 18,
    rating: 4.9,
    reviewsCount: 312,
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'A curated palette of high-shimmer eyeshadows and dewy skin tint in dreamy lavender and neutral rose tones, ideal for that glass-skin model aesthetic.',
    tags: ['Makeup', 'Luxury', 'Lips', 'Palette', 'Sephora'],
    isLuxury: true
  },
  {
    id: 'b2',
    brand: 'Nykaa Luxe',
    title: 'Aura of Lavender Luxury Eau de Parfum',
    category: 'beauty',
    subCategory: 'Perfumes',
    price: 6800,
    originalPrice: 8000,
    discount: 15,
    rating: 4.8,
    reviewsCount: 95,
    images: [
      'https://images.unsplash.com/photo-1541643600914-7830846836eb?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Captivating sensual blend of French lavender fields, freshly bloomed white jasmines, and high-purity premium sandalwood base.',
    tags: ['Luxury', 'Perfumes', 'Fragrance', 'Gift Session'],
    isLuxury: true
  },
  {
    id: 'b3',
    brand: 'The Summer House',
    title: 'Orchid Glow Botanical Skincare Set',
    category: 'beauty',
    subCategory: 'Skincare',
    price: 2450,
    originalPrice: 3100,
    discount: 21,
    rating: 4.7,
    reviewsCount: 140,
    images: [
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Deeply nourishing organically sourced hibiscus face serum and rosewood night balm. Designed to restore barrier health with clean plant components.',
    tags: ['Organic', 'Skincare', 'Serum', 'Clean Beauty'],
    instagramStoreId: 'thesummerhouse'
  },
  {
    id: 'b4',
    brand: 'Miss Mosa',
    title: 'Gel Nail Art lacquer - Dusty Amethyst',
    category: 'beauty',
    subCategory: 'Nail Products',
    price: 750,
    originalPrice: 950,
    discount: 21,
    rating: 4.6,
    reviewsCount: 180,
    images: [
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Long-lasting high-gloss gel nails with custom diamond dust glitter. No UV lamp required, chip-free formula.',
    tags: ['Nails', 'Instagram Store', 'Pastels', 'Gel Nails'],
    instagramStoreId: 'missmosa'
  },

  // --- Accessories (Bags, Jewellery, Watches, Hair Accessories) ---
  {
    id: 'a1',
    brand: 'StyleSphere Luxe',
    title: 'Quilted Leather Shoulder Clutch Bag',
    category: 'bags',
    subCategory: 'Bags',
    price: 5200,
    originalPrice: 7500,
    discount: 30,
    rating: 4.7,
    reviewsCount: 82,
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Structured vegan leather bag in elegant pastel pink with adjustable signature metal chain link strap. Multiple inner pockets and magnetic flap lock.',
    sizes: ['Standard'],
    colors: ['Pastel Pink', 'Pale Amethyst'],
    tags: ['Bags', 'Luxury', 'Boutique', 'Clutch'],
    isLuxury: true
  },
  {
    id: 'a2',
    brand: 'Anokhi',
    title: 'Pearl Floral Choker Necklace Set',
    category: 'jewellery',
    subCategory: 'Jewellery',
    price: 4900,
    originalPrice: 6000,
    discount: 18,
    rating: 4.9,
    reviewsCount: 61,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Charming choker necklace with real high-luster freshwater pearls and customized intricate kundan floral medallions.',
    tags: ['Jewellery', 'Kundan', 'Pearls', 'Indian Wedding'],
    instagramStoreId: 'anokhi'
  },
  {
    id: 'a3',
    brand: 'Basil Leaf',
    title: 'Elegant Satin Pearl Bow Clip',
    category: 'hair-accessories',
    subCategory: 'Hair Accessories',
    price: 650,
    originalPrice: 999,
    discount: 35,
    rating: 4.5,
    reviewsCount: 310,
    images: [
      'https://images.unsplash.com/photo-1576243308754-b52af74be814?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Beautiful hand-constructed premium satin bow with dangling pearls. Instantly transforms average updos into luxurious Pinterest outfits.',
    tags: ['Hair Accessories', 'Bows', 'Pearl', 'Pinterest Look'],
    instagramStoreId: 'basilleaf'
  },
  {
    id: 'a4',
    brand: 'Tata CLiQ Luxury',
    title: 'Amethyst Quartz Rosy Gold Watch',
    category: 'accessories',
    subCategory: 'Watches',
    price: 15400,
    originalPrice: 19500,
    discount: 21,
    rating: 4.8,
    reviewsCount: 44,
    images: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Exquisite rose-gold linked strap luxury watch with actual amethyst stone shards embedded around the quartz watch face.',
    tags: ['Watches', 'Accessories', 'Luxury', 'Rose Gold', 'Quartz'],
    isLuxury: true
  },

  // --- Footwear ---
  {
    id: 'f1',
    brand: 'Pastels and Pop',
    title: 'Zardozi Handcrafted Luxury Juttis',
    category: 'footwear',
    subCategory: 'Juttis',
    price: 3200,
    originalPrice: 3900,
    discount: 17,
    rating: 4.8,
    reviewsCount: 190,
    images: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Stunning leather juttis adorned with dabka, sequins, and golden zardozi embroidery over a lovely lavender velvet base. Padded sole for comfort.',
    sizes: ['36', '37', '38', '39', '40'],
    colors: ['Soft Lavender', 'Pure Pink'],
    tags: ['Footwear', 'Juttis', 'Handcrafted', 'Wedding Look'],
    instagramStoreId: 'pastelsandpop'
  },
  {
    id: 'f2',
    brand: 'AJIO Luxe',
    title: 'Tangled Heel Sandals in Rose Gold',
    category: 'footwear',
    subCategory: 'Heels',
    price: 4500,
    originalPrice: 5999,
    discount: 25,
    rating: 4.6,
    reviewsCount: 77,
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&auto=format&fit=crop&q=80'
    ],
    description: '3.5 inch pencil heels featuring luxurious thin straps wrapping elegantly. Ideal for high luxury evening banquets.',
    sizes: ['37', '38', '39', '40'],
    colors: ['Rose Gold', 'Champagne Silver'],
    tags: ['Footwear', 'Heels', 'Sandals', 'Luxury'],
    isLuxury: true
  },
  {
    id: 'f3',
    brand: 'Miripret',
    title: 'Floral Applique Pastel Slippers',
    category: 'footwear',
    subCategory: 'Slippers',
    price: 1800,
    originalPrice: 2400,
    discount: 25,
    rating: 4.5,
    reviewsCount: 52,
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Sweet, easy-wear home and casual sliders featuring organic thread embroidery and handcrafted floral appliques.',
    sizes: ['36', '37', '38', '39'],
    colors: ['Blush Pink', 'Mint Green'],
    tags: ['Footwear', 'Sliders', 'Flower Look', 'Instagram Store'],
    instagramStoreId: 'miripret'
  },
  {
    id: 'f4',
    brand: 'StyleSphere Heritage',
    title: 'Braided Strap Block Sandals',
    category: 'footwear',
    subCategory: 'Sandals',
    price: 2199,
    originalPrice: 3299,
    discount: 33,
    rating: 4.4,
    reviewsCount: 110,
    images: [
      'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Casual chic square-toe sandals with thick hand-braided straps and stable 2-inch block heel block.',
    sizes: ['36', '37', '38', '39', '40'],
    colors: ['Lilac Accent', 'Sand Beige'],
    tags: ['Footwear', 'Sandals', 'Summer', 'Block Heels'],
  }
];

export const instagramStores: InstagramStore[] = [
  {
    id: 'kakabyeliza',
    name: 'Kaka by Eliza',
    handle: '@kaka.by.eliza',
    logo: '🌸',
    description: 'Curated breathable handblock prints, comfortable fits, and elegant pastel silhouettes inspired by Indian fields.',
    followers: '215k',
    category: 'Organic Cotton & Handblocks',
    rating: 4.8,
    reviewsCount: 2200,
    featuredProducts: ['w7']
  },
  {
    id: 'pinklay',
    name: 'Pinklay',
    handle: '@pinklayindia',
    logo: '🌺',
    description: 'Striving to bring hand-crafted Indian textures into globally appealing contemporized loungewear and daywear.',
    followers: '540k',
    category: 'Handblock & Leisure',
    rating: 4.7,
    reviewsCount: 8900,
    featuredProducts: ['w3']
  },
  {
    id: 'kharakapas',
    name: 'Khara Kapas',
    handle: '@kharakapas',
    logo: '🌻',
    description: 'Literally meaning "pure cotton". Handcrafting earthly elegance and lightweight fluid silhouettes with sheer elegance.',
    followers: '320k',
    category: 'Sustainable Linen & Mulmul',
    rating: 4.9,
    reviewsCount: 3100,
    featuredProducts: ['w5']
  },
  {
    id: 'nicobar',
    name: 'Nicobar',
    handle: '@nicobar',
    logo: '🌴',
    description: 'Modern relaxed lifestyle inspired by travel, nature, and the gentle breeze of the Indian Ocean.',
    followers: '480k',
    category: 'Premium Modern Indo-Western',
    rating: 4.6,
    reviewsCount: 4500,
    featuredProducts: ['w9']
  },
  {
    id: 'thesummerhouse',
    name: 'The Summer House',
    handle: '@thesummerhouse.in',
    logo: '🌾',
    description: 'Pristine silhouettes, conscious production patterns, ethical luxury, and premium organic skincare essentials.',
    followers: '190k',
    category: 'Ethical Craft & Clean Beauty',
    rating: 4.8,
    reviewsCount: 1500,
    featuredProducts: ['b3']
  },
  {
    id: 'anokhi',
    name: 'Anokhi',
    handle: '@anokhicrafts',
    logo: '⚜️',
    description: 'Legendary Rajasthani kundan motifs, handmade heritage pearls, and stunning vintage jewellery revivals.',
    followers: '280k',
    category: 'Heritage Kundan & Pearls',
    rating: 4.9,
    reviewsCount: 3800,
    featuredProducts: ['a2']
  },
  {
    id: 'basilleaf',
    name: 'Basil Leaf',
    handle: '@basilleaf_boutique',
    logo: '🍃',
    description: 'Beautiful chic accessories and Pinterest-board hair assets hand-tailored with premium satins.',
    followers: '125k',
    category: 'Haute Hair Essentials',
    rating: 4.5,
    reviewsCount: 920,
    featuredProducts: ['a3']
  },
  {
    id: 'pastelsandpop',
    name: 'Pastels and Pop',
    handle: '@pastelsandpop',
    logo: '🥿',
    description: 'India\'s absolute favorite handcrafted luxury label specialized in premium festive juttis.',
    followers: '610k',
    category: 'Zardozi Festive Juttis',
    rating: 4.8,
    reviewsCount: 12000,
    featuredProducts: ['f1']
  },
  {
    id: 'miripret',
    name: 'Miripret',
    handle: '@miripret_official',
    logo: '🩰',
    description: 'Playful sliders, soft pastel thread embroidered slip-ons, and delicate daily footwear.',
    followers: '85k',
    category: 'Floral Footwear Designs',
    rating: 4.6,
    reviewsCount: 610,
    featuredProducts: ['f3']
  },
  {
    id: 'missmosa',
    name: 'Miss Mosa',
    handle: '@miss_mosa',
    logo: '💅',
    description: 'Glamourous boutique nail polishes, gel lacquers, and customized chrome sets for style-forward girls.',
    followers: '142k',
    category: 'Boutique Cosmetics & Nails',
    rating: 4.7,
    reviewsCount: 1400,
    featuredProducts: ['b4']
  }
];
