export const menuItems = [
  // COFFEE
  {
    id: 'c1',
    name: 'Irish Cold Coffee',
    description: 'Our top seller! Thick, creamy espresso blended with cold-pressed milk and smooth Irish flavored notes.',
    price: '$3.50',
    priceINR: '₹240',
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=600',
    tag: 'Best Seller',
    rating: 4.9
  },
  {
    id: 'c2',
    name: 'Premium Cappuccino',
    description: 'Perfect golden ratio of hot rich espresso and velvety, silky steamed milk with masterfully poured microfoam art.',
    price: '$2.80',
    priceINR: '₹180',
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=600',
    tag: 'Classic Hot',
    rating: 4.8
  },
  {
    id: 'c3',
    name: 'Creamy Hot Chocolate',
    description: 'Luxurious melted Belgian chocolate slow-whipped with hot steamed milk and premium raw cocoa dust.',
    price: '$3.20',
    priceINR: '₹210',
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&q=80&w=600',
    tag: 'Indulgent',
    rating: 4.9
  },
  {
    id: 'c4',
    name: 'Irish Espresso Double',
    description: 'An intense, robust double shot of 100% Arabica, extracted over optimal temperature with smooth Irish undertones.',
    price: '$2.50',
    priceINR: '₹160',
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600',
    tag: 'Bold Shot',
    rating: 4.7
  },

  // PIZZAS
  {
    id: 'pz1',
    name: 'Cheese Butter Masala Pizza',
    description: 'Our legendary street-fusion masterpiece! Rich paneer butter masala gravy loaded with premium stringy mozzarella & fresh chopped chilies.',
    price: '$6.50',
    priceINR: '₹380',
    category: 'pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600',
    tag: 'Signature Fusion',
    rating: 4.9
  },
  {
    id: 'pz2',
    name: 'Tandoori Cottage Cheese Pizza',
    description: 'A fiery fusion base loaded with hot tandoor-marinated paneer chunks, crisp capsicum, onions, and field-fresh herbs.',
    price: '$6.00',
    priceINR: '₹350',
    category: 'pizza',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=600',
    tag: 'Hot & Spicy',
    rating: 4.8
  },
  {
    id: 'pz3',
    name: 'Double Cheese Margherita Pizza',
    description: 'Simple and perfect. Heavily loaded with golden-baked premium mozzarella, herbed tomato compote, and aromatic basil.',
    price: '$5.50',
    priceINR: '₹320',
    category: 'pizza',
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&q=80&w=600',
    tag: 'Cheese Lover',
    rating: 4.7
  },

  // NACHOS & SNACKS
  {
    id: 'n1',
    name: 'Cheese Garlic Bread',
    description: 'Warm, crusty baked baguette toasted with garlic-infused herbed butter and filled with molten liquid mozzarella.',
    price: '$3.20',
    priceINR: '₹190',
    category: 'nachos',
    image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&q=80&w=600',
    tag: 'Highly Loved',
    rating: 4.9
  },
  {
    id: 'n2',
    name: 'Veg Club Sandwich',
    description: 'Our iconic triple-decker! Packed with layers of fresh vegetables, cheese slices, seasoned potato spread, and sharp mint chutney.',
    price: '$3.50',
    priceINR: '₹220',
    category: 'nachos',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=600',
    tag: 'Massive Portion',
    rating: 4.9
  },
  {
    id: 'n3',
    name: 'Ultimate Loaded Nachos',
    description: 'Crispy stone-ground tortilla chips piled high with warm double-cheese lava, spiced black beans, olives, and fresh tangy salsa.',
    price: '$4.20',
    priceINR: '₹240',
    category: 'nachos',
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&q=80&w=600',
    tag: 'Best To Share',
    rating: 4.8
  },

  // DESSERTS & SWEETS
  {
    id: 'd1',
    name: 'Chocolate Thick Shake',
    description: 'An indulgent, velvet-textured shake made with rich Belgian chocolate fudge, chocolate chips, and sweet vanilla ice cream scoops.',
    price: '$3.80',
    priceINR: '₹220',
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600',
    tag: 'Indulgent Signature',
    rating: 4.9
  },
  {
    id: 'd2',
    name: 'Sizzling Muddy Brownie',
    description: 'Fresh fudgy chocolate brownie served hot on a sizzling iron skillet, topped with cold vanilla ice cream and streaming chocolate lava.',
    price: '$4.00',
    priceINR: '₹240',
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=600',
    tag: 'House Special',
    rating: 4.9
  },

  // COLD & REFRESHING
  {
    id: 'r1',
    name: 'Classic Mint Mojito',
    description: 'Hand-muddled fresh spear-mint leaves and sharp lime wedges built over crushed ice, simple cane syrup, and bubbly refreshing soda.',
    price: '$3.00',
    priceINR: '₹185',
    category: 'refreshing',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600',
    tag: 'Iced Cooler',
    rating: 4.7
  },
  {
    id: 'r2',
    name: 'Choco Oreo Frappe',
    description: 'Chilled rich double espresso blended with crunchy Oreo cookie bits, smooth chocolate glaze, and whipped vanilla peaks on top.',
    price: '$3.90',
    priceINR: '₹230',
    category: 'refreshing',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600',
    tag: 'Ice Blended',
    rating: 4.8
  }
];

export const whyChooseUs = [
  {
    id: 'w1',
    title: 'Open 24/7, Year-Round',
    description: 'Satisfy those food cravings at literally any hour. We are open around the-clock, 24 hours a day, 7 days a week in Kudasan.',
    iconName: 'Clock'
  },
  {
    id: 'w2',
    title: 'Double Seating Vibe',
    description: 'Relax in our breezy casual open-air cafe on the ground floor or enjoy the air-conditioned dining experience on the first floor.',
    iconName: 'Layout'
  },
  {
    id: 'w3',
    title: 'Chocolate-Themed Interiors',
    description: 'Bask in a cozy, indulgent chocolate-inspired decor that is warm, welcoming, and perfect for your social media captures.',
    iconName: 'Sparkles'
  },
  {
    id: 'w4',
    title: 'Loved by 5,000+ Locals',
    description: 'Trusted by college students and local families alike with a stellar 4.2-star rating from over 5,100 Gandhinagar reviews.',
    iconName: 'Star'
  },
  {
    id: 'w5',
    title: 'Diverse Global Favorites',
    description: 'From North Indian special comfort curries and Biryanis to authentic Chinese, Mexican, and Continental fast-food favorites.',
    iconName: 'Utensils'
  },
  {
    id: 'w6',
    title: 'Budget-Friendly Pricing',
    description: 'We believe excellent portions and mouth-watering flavors should be affordable. Perfect for students and families.',
    iconName: 'Heart'
  }
];

export const testimonials = [
  {
    id: 't1',
    name: 'Tushar Bhadja',
    review: 'Cafe Creamoholic in Kudasan is my absolute favorite go-to 24/7 spot! Outstanding chocolate-themed venue, and their Cheese Butter Masala and Chocolate Thick Shakes are incredibly delicious.',
    rating: 5,
    date: '2 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
    role: 'Regular Guest'
  },
  {
    id: 't2',
    name: 'Priya Patel',
    review: 'The dual seating concept is great! Had the loaded Cheese Garlic Bread downstairs first, then finished a full family dinner upstairs on the first floor. Truly the best late-night spot in Gandhinagar.',
    rating: 5,
    date: '1 week ago',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    role: 'Food Blogger'
  },
  {
    id: 't3',
    name: 'Aarav Shah',
    review: 'Being open 24 hours is a absolute lifesaver for our late-night exam study sessions. Super affordable menu, cozy corners, and outstanding Irish Cold Coffee!',
    rating: 5,
    date: '3 days ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    role: 'Student at PDPU'
  },
  {
    id: 't4',
    name: 'Karan Mehta',
    review: 'Amazing flavor consistency here. Their Cheese Butter Masala and Veg Club Sandwich are outstandingly delicious. Fast home delivery orders too.',
    rating: 4.8,
    date: '1 month ago',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    role: 'Software Engineer'
  },
  {
    id: 't5',
    name: 'Sneha Gupta',
    review: 'Highly family-friendly restaurant seating upstairs. Excellent service, clean tables, and their Cheese Garlic Bread keeps my kids asking to go back every weekend.',
    rating: 5,
    date: 'Just recently',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
    role: 'Local Resident'
  }
];

export const galleryItems = [
  {
    id: 'g1',
    title: 'Chocolate-Themed Ambiance',
    category: 'ambience',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g2',
    title: 'Creamy Irish Cold Coffee',
    category: 'brewing',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g3',
    title: 'Sizzling mud brownie prep',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g4',
    title: 'Breezy open-air garden space',
    category: 'ambience',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g5',
    title: 'Rich warm Cappuccino art',
    category: 'brewing',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g6',
    title: 'Cheese Garlic Bread bake',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g7',
    title: 'Cafe laughter over sweet shakes',
    category: 'moments',
    image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g8',
    title: 'Celebrating together at Kudasan',
    category: 'moments',
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=800'
  }
];
