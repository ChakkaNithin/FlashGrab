import axios from 'axios';

const STORE_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN || 'flashgrab.myshopify.com';
const STOREFRONT_TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN || '';

const isPlaceholderToken = !STOREFRONT_TOKEN || STOREFRONT_TOKEN.includes('your_storefront_token_here');

// High-Fidelity Mock Database containing stunning, trend-focused products
export const MOCK_PRODUCTS = [
  {
    id: 'prod_1',
    handle: 'nebula-smart-ring',
    title: 'Nebula Smart Futuristic Health Ring',
    description: 'Track your health in style. The Nebula Smart Ring monitors your heart rate, sleep quality, blood oxygen, and daily activity. Crafted from aerospace-grade titanium, it is water-resistant up to 50m and boasts a 7-day battery life. Syncs seamlessly with iOS & Android.',
    descriptionHtml: '<h3>Experience the Future of Wellness</h3><p>Crafted with premium aerospace titanium, the Nebula Smart Ring combines luxury aesthetics with powerful health tracking metrics.</p><ul><li><b>Continuous Monitoring:</b> Heart rate, sleep architecture, SpO2, and stress indexes.</li><li><b>Aerospace Grade:</b> Ultra-lightweight titanium casing with hypoallergenic inner mold.</li><li><b>Battery Life:</b> High-density cell offering 7 full days on a single 45-minute charge.</li><li><b>Waterproof:</b> rated up to IP68 (5ATM).</li></ul>',
    price: 3999,
    compareAtPrice: 7999,
    images: [
      'https://images.unsplash.com/photo-1613141411244-0e4ac259d217?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80'
    ],
    availableForSale: true,
    variants: [
      { id: 'v1_1', title: 'Size 8 / Titanium Black', price: 3999 },
      { id: 'v1_2', title: 'Size 9 / Titanium Black', price: 3999 },
      { id: 'v1_3', title: 'Size 10 / Titanium Gold', price: 3999 }
    ],
    tags: ['flash-deal', 'best-seller', 'trending'],
    collections: ['electronics', 'gaming', 'summer-deals', 'winter-collection'],
    rating: 4.8
  },
  {
    id: 'prod_2',
    handle: 'aura-ambient-led-bar',
    title: 'Aura Sync Ambient LED Light Bar',
    description: 'Transform your room or gaming setup. The Aura Sync Bar pulses to sound, offers 16 million colors, and controls via a dedicated smart app. Features pre-built scenes for movies, gaming, and relaxing.',
    descriptionHtml: '<h3>Vibe Up Your Living Workspace</h3><p>Unleash a spectrum of 16 million RGB colors that sync with your monitor, TV, or live music beat.</p><ul><li><b>Sound Sync:</b> Responsive microphone matches ambient beats.</li><li><b>Smart Control:</b> App and voice command support (Alexa & Google Assistant).</li><li><b>Easy Mount:</b> Stand vertically or stick behind screens.</li></ul>',
    price: 1499,
    compareAtPrice: 2999,
    images: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?w=600&auto=format&fit=crop&q=80'
    ],
    availableForSale: true,
    variants: [
      { id: 'v2_1', title: 'Single Pack', price: 1499 },
      { id: 'v2_2', title: 'Dual Pack / Sync Box', price: 2799 }
    ],
    tags: ['flash-deal', 'trending'],
    collections: ['electronics', 'gaming', 'home-kitchen', 'summer-deals', 'monsoon-essentials'],
    rating: 4.6
  },
  {
    id: 'prod_3',
    handle: 'cyber-beats-earbuds',
    title: 'Cyber Beats Pro ANC Wireless Earbuds',
    description: 'Immersive sound with 45dB Active Noise Cancellation. Featuring futuristic transparent casing, ultra-low 40ms gaming latency, IPX5 water resistance, and 40 hours of playtime with the case.',
    descriptionHtml: '<h3>Transparent Audio Mastery</h3><p>Engineered for gamers and music enthusiasts who demand sleek design and acoustic excellence.</p><ul><li><b>Hybrid ANC:</b> 45dB active suppression blocks external distractions.</li><li><b>Gaming Mode:</b> 40ms lag-free transmission.</li><li><b>Futuristic Case:</b> Cyberpunk transparent chassis with neon glow battery display.</li></ul>',
    price: 2499,
    compareAtPrice: 4999,
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=600&auto=format&fit=crop&q=80'
    ],
    availableForSale: true,
    variants: [
      { id: 'v3_1', title: 'Neon Orange', price: 2499 },
      { id: 'v3_2', title: 'Cyber Black', price: 2499 }
    ],
    tags: ['flash-deal', 'trending', 'best-seller'],
    collections: ['electronics', 'gaming', 'sports-fitness', 'festive-season', 'winter-collection'],
    rating: 4.7
  },
  {
    id: 'prod_4',
    handle: 'vortex-portable-blender',
    title: 'Vortex Rapid-Charge Portable Blender',
    description: 'Blends smoothies, shakes, and iced drinks on the go. Armed with a 6-blade stainless steel assembly, USB-C fast charging, and a leak-proof travel loop. Fully waterproof and easy to self-clean.',
    descriptionHtml: '<h3>Nutrition Anywhere, Instantly</h3><p>The Vortex Portable Blender delivers powerful motor speeds in a pocketable travel container.</p><ul><li><b>Powerful Blades:</b> 6-point 3D stainless steel blades crush ice in 20 seconds.</li><li><b>USB-C Rechargeable:</b> Up to 15 blends per single charge.</li><li><b>Safety Lock:</b> Magnetic safety sensors prevent accidental spinning.</li></ul>',
    price: 1299,
    compareAtPrice: 2499,
    images: [
      'https://images.unsplash.com/photo-1578643463396-0997cb5328c1?w=600&auto=format&fit=crop&q=80'
    ],
    availableForSale: true,
    variants: [
      { id: 'v4_1', title: 'Vortex Ice White', price: 1299 },
      { id: 'v4_2', title: 'Vortex Stealth Black', price: 1299 }
    ],
    tags: ['flash-deal'],
    collections: ['home-kitchen', 'sports-fitness', 'summer-deals', 'monsoon-essentials'],
    rating: 4.5
  },
  {
    id: 'prod_5',
    handle: 'nomad-cyberpunk-jacket',
    title: 'Nomad Cyberpunk Windbreaker Hoody',
    description: 'Weatherproof outer shield with geometric cyberpunk graphics. Features tactical storage straps, dynamic neon reflective details, and utility pockets. Designed for comfort and streetwear styles.',
    descriptionHtml: '<h3>Tactical Cyber Streetwear</h3><p>Stand out in rain or dark. Features reflective panels and multi-strap utility pockets.</p><ul><li><b>Techwear Shell:</b> Water-resistant dynamic nylon blend.</li><li><b>Night Glow:</b> Embedded high-reflectivity neon patterns.</li><li><b>Straps:</b> Adjustable tactical buckles.</li></ul>',
    price: 3499,
    compareAtPrice: 6999,
    images: [
      'https://images.unsplash.com/photo-1548883354-7622d03aca27?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80'
    ],
    availableForSale: true,
    variants: [
      { id: 'v5_1', title: 'Medium / Neon Black', price: 3499 },
      { id: 'v5_2', title: 'Large / Neon Black', price: 3499 },
      { id: 'v5_3', title: 'XL / Neon Black', price: 3499 }
    ],
    tags: ['trending', 'best-seller'],
    collections: ['fashion', 'winter-collection', 'monsoon-essentials'],
    rating: 4.9
  },
  {
    id: 'prod_6',
    handle: 'glow-serum-set',
    title: 'Hydro-Glow Hyaluronic Vitamin C Serum',
    description: 'Get radiant, hydrated glass skin. Formulated with 2% pure Hyaluronic Acid and dynamic Vitamin C micro-beads for maximum absorption. Vegan, cruelty-free, and suitable for all skin types.',
    descriptionHtml: '<h3>Unlock Glass Skin Radiance</h3><p>Hydrate deeply while repairing hyperpigmentation with our clinical vitamin blend.</p><ul><li><b>Moisture Lock:</b> 2% pure hyaluronic hydration sheets.</li><li><b>Brightening:</b> Encapsulated vitamin C beads absorb instantly.</li></ul>',
    price: 899,
    compareAtPrice: 1599,
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&auto=format&fit=crop&q=80'
    ],
    availableForSale: true,
    variants: [
      { id: 'v6_1', title: 'Standard Pack (30ml)', price: 899 },
      { id: 'v6_2', title: 'Double Pack (60ml)', price: 1599 }
    ],
    tags: ['trending'],
    collections: ['beauty-personal-care', 'summer-deals', 'festive-season'],
    rating: 4.4
  },
  {
    id: 'prod_7',
    handle: 'tactical-sports-massage-gun',
    title: 'Apex Tactical Muscle Massage Gun',
    description: 'Ultra-quiet brushless motor with 30 speed levels. Perfect for recovery after workouts, relieving stiffness, and boosting blood circulation. Includes 6 interchangeable massage heads.',
    descriptionHtml: '<h3>Pro-Level Deep Tissue Recovery</h3><p>Relieve tension in seconds. Features high-frequency percussive waves with whisper-quiet tech.</p><ul><li><b>Whisper Quiet:</b> Under 40dB brushless heavy motor.</li><li><b>Speed Controls:</b> 30 individual strength levels.</li></ul>',
    price: 2999,
    compareAtPrice: 5999,
    images: [
      'https://images.unsplash.com/photo-1600881333168-2ef49b341f30?w=600&auto=format&fit=crop&q=80'
    ],
    availableForSale: true,
    variants: [
      { id: 'v7_1', title: 'Apex Gun Black', price: 2999 },
      { id: 'v7_2', title: 'Apex Gun Grey', price: 2999 }
    ],
    tags: ['trending', 'best-seller'],
    collections: ['sports-fitness', 'electronics', 'winter-collection'],
    rating: 4.8
  },
  {
    id: 'prod_8',
    handle: 'rgb-gaming-keyboard',
    title: 'Apex Mech Cyberpunk Hot-Swap Keyboard',
    description: 'Compact 75% mechanical gaming keyboard. Features hot-swappable yellow linear switches, pre-lubed stabilizers, customized cyberpunk keycap themes, and a dynamic glowing media knob.',
    descriptionHtml: '<h3>Tactile Perfection for Gamers</h3><p>Satisfying sound and hyper-fast response switches, encased in a gorgeous neon cyber deck.</p><ul><li><b>Linear Switches:</b> Pre-lubed linear gold switches.</li><li><b>Hot-Swap:</b> Custom 3-pin or 5-pin keycaps swap instantly.</li></ul>',
    price: 4599,
    compareAtPrice: 8999,
    images: [
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80'
    ],
    availableForSale: true,
    variants: [
      { id: 'v8_1', title: 'Cyberpunk Theme (Linear)', price: 4599 },
      { id: 'v8_2', title: 'Retro Theme (Clicky)', price: 4599 }
    ],
    tags: ['best-seller', 'trending'],
    collections: ['gaming', 'electronics', 'festive-season'],
    rating: 4.9
  },
  {
    id: 'prod_9',
    handle: 'kinetic-levitating-globe',
    title: 'Kinetic Levitating Glow Globe',
    description: 'A stunning decorative piece. The globe floats in mid-air using electromagnetism and glows with color-changing LED sequences. A futuristic desktop addition for kids and gaming rooms.',
    descriptionHtml: '<h3>Defy Gravity in Style</h3><p>Electromagnetic levitation floats the map smoothly in space, glowing with ambient LED lights.</p><ul><li><b>Magnetic Float:</b> Seamless hovering with rotating velocity.</li></ul>',
    price: 1999,
    compareAtPrice: 3999,
    images: [
      'https://images.unsplash.com/photo-1589254065878-42c9da997008?w=600&auto=format&fit=crop&q=80'
    ],
    availableForSale: true,
    variants: [
      { id: 'v9_1', title: 'Magnetic Stand', price: 1999 }
    ],
    tags: ['trending'],
    collections: ['toys-kids', 'home-kitchen', 'festive-season'],
    rating: 4.5
  },
  {
    id: 'prod_10',
    handle: 'smart-drip-coffee-maker',
    title: 'Smart Drip Automated Barista Coffee Maker',
    description: 'Schedule your morning coffee from your phone. Pre-sets brew strength, water heat levels, and has an automated heating plate that keeps coffee perfectly warm for 2 hours.',
    descriptionHtml: '<h3>Wake up to Premium Barista Aroma</h3><p>Perfect temperature extraction and app integrations allow smart automation.</p>',
    price: 4999,
    compareAtPrice: 9999,
    images: [
      'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&auto=format&fit=crop&q=80'
    ],
    availableForSale: true,
    variants: [
      { id: 'v10_1', title: 'Onyx Black', price: 4999 }
    ],
    tags: ['best-seller'],
    collections: ['home-kitchen', 'electronics'],
    rating: 4.7
  },
  {
    id: 'prod_11',
    handle: 'cyber-stealth-backpack',
    title: 'Cyber Stealth Anti-Theft Backpack',
    description: 'An futuristic shell backpack built for commuters and tech geeks. Features water-resistant hard-shell structure, hidden zippers, built-in USB charging ports, and secret slots.',
    descriptionHtml: '<h3>Commute Protected. Commute Cyber.</h3><p>Sleek geometric hard shell panel protects computers from shock and rain.</p>',
    price: 2799,
    compareAtPrice: 4999,
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80'
    ],
    availableForSale: true,
    variants: [
      { id: 'v11_1', title: 'Standard / Matte Grey', price: 2799 },
      { id: 'v11_2', title: 'Premium / Carbon Fiber Black', price: 3499 }
    ],
    tags: ['best-seller', 'trending'],
    collections: ['fashion', 'sports-fitness', 'monsoon-essentials'],
    rating: 4.8
  },
  {
    id: 'prod_12',
    handle: 'neon-glow-building-blocks',
    title: 'Cyber-Frame Neon Glow Building Blocks',
    description: 'Create glowing, light-up structures! Includes 250 translucent building blocks, rechargeable micro-LED studs, and an instruction book to construct amazing futuristic vehicles and cities.',
    descriptionHtml: '<h3>Light Up Your Imagination</h3><p>Translucent blocks illuminate when snapped onto the electronic base grid.</p>',
    price: 1599,
    compareAtPrice: 2999,
    images: [
      'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&auto=format&fit=crop&q=80'
    ],
    availableForSale: false, // Out of Stock demonstration!
    variants: [
      { id: 'v12_1', title: '250pcs LED Set', price: 1599 }
    ],
    tags: ['trending'],
    collections: ['toys-kids'],
    rating: 4.6
  }
];

// Helper to query mock collections
const getMockProductsByCollection = (collectionHandle) => {
  return MOCK_PRODUCTS.filter(p => p.collections.includes(collectionHandle));
};

// Main Shopify service object
export const shopifyService = {
  // Execute actual storefront queries or fall back
  async query(graphqlQuery, variables = {}) {
    if (isPlaceholderToken) {
      // Direct mock pathway
      return null;
    }

    try {
      const response = await axios.post(
        `https://${STORE_DOMAIN}/api/2023-07/graphql.json`,
        { query: graphqlQuery, variables },
        {
          headers: {
            'Content-Type': 'application/json',
            'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
          },
          timeout: 5000,
        }
      );
      if (response.data && response.data.errors) {
        throw new Error(response.data.errors[0].message);
      }
      return response.data.data;
    } catch (e) {
      console.warn('[Shopify API] Connection failed or credentials incorrect. Using offline high-fidelity mock data.', e.message);
      return null;
    }
  },

  // Fetch seasonal picks
  async getCollectionProducts(collectionHandle, limit = 8) {
    const query = `
      query getCollectionProducts($handle: String!, $first: Int!) {
        collection(handle: $handle) {
          title
          products(first: $first) {
            edges {
              node {
                id
                title
                handle
                description
                availableForSale
                priceRange {
                  minVariantPrice {
                    amount
                    currencyCode
                  }
                }
                compareAtPriceRange {
                  minVariantPrice {
                    amount
                    currencyCode
                  }
                }
                images(first: 2) {
                  edges {
                    node {
                      url
                    }
                  }
                }
                variants(first: 10) {
                  edges {
                    node {
                      id
                      title
                      price {
                        amount
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    `;

    const data = await this.query(query, { handle: collectionHandle, first: limit });
    
    if (data && data.collection) {
      // Parse Shopify nodes to custom plain objects
      return data.collection.products.edges.map(edge => this.parseShopifyProduct(edge.node));
    }

    // Fallback Mock Data
    console.log(`[Shopify Mock] Fetching collection: ${collectionHandle}`);
    return getMockProductsByCollection(collectionHandle).slice(0, limit);
  },

  // Fetch flash deals (tagged with 'flash-deal')
  async getProductsByTag(tag, limit = 12) {
    const query = `
      query getProductsByTag($query: String!, $first: Int!) {
        products(first: $first, query: $query) {
          edges {
            node {
              id
              title
              handle
              description
              availableForSale
              priceRange {
                minVariantPrice {
                  amount
                }
              }
              compareAtPriceRange {
                minVariantPrice {
                  amount
                }
              }
              images(first: 2) {
                edges {
                  node {
                    url
                  }
                }
              }
              variants(first: 10) {
                edges {
                  node {
                    id
                    title
                    price {
                      amount
                    }
                  }
                }
              }
            }
          }
        }
      }
    `;

    const data = await this.query(query, { query: `tag:${tag}`, first: limit });
    if (data && data.products) {
      return data.products.edges.map(edge => this.parseShopifyProduct(edge.node));
    }

    // Fallback Mock Data
    console.log(`[Shopify Mock] Fetching products by tag: ${tag}`);
    return MOCK_PRODUCTS.filter(p => p.tags.includes(tag)).slice(0, limit);
  },

  // Fetch best sellers for infinite scroller
  async getTrendingProducts(limit = 12) {
    const query = `
      query getTrending($first: Int!) {
        products(first: $first, sortKey: BEST_SELLING) {
          edges {
            node {
              id
              title
              handle
              description
              availableForSale
              priceRange {
                minVariantPrice {
                  amount
                }
              }
              compareAtPriceRange {
                minVariantPrice {
                  amount
                }
              }
              images(first: 2) {
                edges {
                  node {
                    url
                  }
                }
              }
            }
          }
        }
      }
    `;

    const data = await this.query(query, { first: limit });
    if (data && data.products) {
      return data.products.edges.map(edge => this.parseShopifyProduct(edge.node));
    }

    // Fallback Mock Data
    console.log('[Shopify Mock] Fetching best selling trending products');
    return MOCK_PRODUCTS.filter(p => p.tags.includes('best-seller')).slice(0, limit);
  },

  // Search query debounced on typing
  async searchProducts(searchTerm) {
    const query = `
      query searchProducts($query: String!) {
        products(first: 10, query: $query) {
          edges {
            node {
              id
              title
              handle
              priceRange {
                minVariantPrice {
                  amount
                }
              }
              images(first: 1) {
                edges {
                  node {
                    url
                  }
                }
              }
            }
          }
        }
      }
    `;

    if (!searchTerm || searchTerm.trim() === '') return [];

    const data = await this.query(query, { query: `title:*${searchTerm}*` });
    if (data && data.products) {
      return data.products.edges.map(edge => this.parseShopifyProduct(edge.node));
    }

    // Fallback Mock Data
    console.log(`[Shopify Mock] Searching products for: "${searchTerm}"`);
    return MOCK_PRODUCTS.filter(p => 
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      p.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  },

  // Product detail fetch
  async getProductByHandle(handle) {
    const query = `
      query getProduct($handle: String!) {
        product(handle: $handle) {
          id
          title
          handle
          description
          descriptionHtml
          availableForSale
          priceRange {
            minVariantPrice {
              amount
            }
          }
          compareAtPriceRange {
            minVariantPrice {
              amount
            }
          }
          images(first: 5) {
            edges {
              node {
                url
              }
            }
          }
          variants(first: 15) {
            edges {
              node {
                id
                title
                availableForSale
                price {
                  amount
                }
              }
            }
          }
        }
      }
    `;

    const data = await this.query(query, { handle });
    if (data && data.product) {
      return this.parseShopifyProduct(data.product);
    }

    // Fallback Mock Data
    console.log(`[Shopify Mock] Fetching product by handle: "${handle}"`);
    const mockProd = MOCK_PRODUCTS.find(p => p.handle === handle);
    return mockProd || null;
  },

  // Helper parser for Shopify formats
  parseShopifyProduct(node) {
    const images = node.images?.edges?.map(edge => edge.node.url) || [];
    const price = parseFloat(node.priceRange?.minVariantPrice?.amount || 0);
    const compareAtPriceStr = node.compareAtPriceRange?.minVariantPrice?.amount;
    const compareAtPrice = compareAtPriceStr ? parseFloat(compareAtPriceStr) : null;
    const variants = node.variants?.edges?.map(edge => ({
      id: edge.node.id,
      title: edge.node.title,
      price: parseFloat(edge.node.price?.amount || price),
      availableForSale: edge.node.availableForSale
    })) || [];

    return {
      id: node.id,
      title: node.title,
      handle: node.handle,
      description: node.description,
      descriptionHtml: node.descriptionHtml || node.description,
      availableForSale: node.availableForSale,
      price,
      compareAtPrice,
      images: images.length > 0 ? images : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'],
      variants,
      tags: [],
      collections: [],
      rating: 4.5 + (Math.random() * 0.5) // realistic rating
    };
  }
};
