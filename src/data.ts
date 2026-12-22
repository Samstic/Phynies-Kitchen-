import { MenuItem, Branch, GalleryItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'egusi-pounded-yam',
    name: 'Phynies Royal Egusi & Pounded Yam',
    price: 9500,
    currency: '₦',
    category: 'swallows',
    description: 'A decadent combination of premium melon seeds, rich spinach (Efo), crayfish, smoked title fish, and assorted luxury cuts of beef. Served with smooth, velvety pounded yam.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhe1SJP8FqVHW8fpmcTWAR4W8zNsw2_YWix8ih2ARkQiPN7rTaXG3V-p4HiZp46NtCq6jndesm4O09SdjwMAIY7tSGwIeH4k-ZQHx7dseDXxOB5jcTTmebjfvU1uAEecEZDqt1m9U4exWjDmuUoZP7WnpEDrePfWwHUTsm6lcJXzVG2nwG7A4QgPa0M9kXJFlBPw0kRA3BhXfpuG8YcNM3gvNYDK86uPN10DsI5uw5T6JHq8paEfKny31rQedvG4eGykDLHHKS5Jge',
    tag: 'Best Seller',
    spiciness: 2
  },
  {
    id: 'smoky-jollof-chicken',
    name: 'Smoky Party Jollof & Heritage Chicken',
    price: 8500,
    currency: '₦',
    category: 'rice',
    description: 'Premium parboiled long-grain rice infused with fire-roasted bell peppers, scotch bonnets, native spices, and smoked over firewood. Accompanied by sweet caramelized plantains (Dodo) and succulent grilled chicken.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDyOjNOhSD9J4JbVcq1yCobQmAdGdi9ZME4UtjOtp26Y-p93Hts4RSerhFIH0EWolBSuiO4ZnWThjWzmDjyH1BQT8ewgREUakMyt4VzABCj9WzZgNt8QCsndjxIRaBlnQ5FNhkbMw1qxkzWhX3G7Dz1nhAdBgF8Q5AdA3GRcHmm_juJAJRWtEiIikBAHhEEemXDcPFRdCO-wbgNQFcBTJVlYotpMAVNvcUyKXofFDrL0BDz9bJXaLDSAD3GmXwPpGmZfXfGjSwKLmy',
    tag: 'Signature',
    spiciness: 1
  },
  {
    id: 'royal-grilled-croaker',
    name: 'Royal Charter Charcoal grilled Fish',
    price: 18500,
    currency: '₦',
    category: 'grilled',
    description: 'A whole freshly caught ocean Croaker, marinated for 24 hours in our secret Phynies blend of native herbs, ginger, local garlic, and chili. Chargrilled to precision and served with spicy tomato chutney, crispy dodo, and dynamic slaw.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_KKaOGgGYhs2PATXfwVyO-4w4gkMFjXaVCEzoH0UuJFzCT58vMhkaltxxroCCo_hkIah47Od2NjuUK5So0zpXrm9QnSMOKN1IfxSdn9yzjIprPoBcrB16_H1kJFNHKdPvueYNtxZGWQskNHYmxQmP-4ET1kug9ZLzi6RTYCOV5_hzBsuEEft9tpNanVFLOSXb7icO5zhrbnWLP8KHPPTQsRtUwjAYMeDLX9dM8f_SmZxe3KxZ4d5_e5MMg3yIC2cjsL3TQm6W5ReR',
    tag: 'Chef Special',
    spiciness: 2
  },
  {
    id: 'spicy-asun',
    name: 'Asun Peppered Goat Medley',
    price: 7500,
    currency: '₦',
    category: 'starters',
    description: 'Slow-roasted, tender goat meat cubes tossed in a fiery habanero glaze, caramelized red onions, and bell peppers. Traditional Nigerian flavor infused with culinary luxury.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    tag: 'Spicy Delight',
    spiciness: 3
  },
  {
    id: 'efo-riro-seafood',
    name: 'Ocean Seafood Efo Riro Feast',
    price: 12500,
    currency: '₦',
    category: 'swallows',
    description: 'Rich, aromatic spinach soup slow-cooked with fresh shrimp, calamari, Atlantic crab claws, and smoked fish. Perfectly seasoned and served with your choice of pounded yam or premium eba.',
    image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=800&q=80',
    tag: 'Luxury',
    spiciness: 2
  },
  {
    id: 'suya-lamb-rack',
    name: 'Kano-Infused Suya Lamb Cutlets',
    price: 15500,
    currency: '₦',
    category: 'grilled',
    description: 'Tender baby lamb chops rubbed in artisanal yaji suya spice, chargrilled, and garnished with sweet purple onions, sliced tomatoes, and extra yaji dust.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80', // Premium grilled presentation
    tag: 'Suya Fusion',
    spiciness: 2
  },
  {
    id: 'zobo-hibiscus-infused',
    name: 'Phynies Signature Gold Zobo',
    price: 3500,
    currency: '₦',
    category: 'drinks',
    description: 'A traditional African hibiscus elixir infused with sweet pineapples, ginger, cloves, fresh lime juice, and finished with safe visual edible gold dust flakes.',
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=800&q=80',
    tag: 'Zero Alcohol',
    spiciness: 0
  },
  {
    id: 'chapman-royale',
    name: 'Royale African Chapman Duo',
    price: 3000,
    currency: '₦',
    category: 'drinks',
    description: 'Nigeria’s classic cocktail elevated with Angostura bitters, fresh cucumber slices, bright oranges, refreshing mint leaves, and light lemon tonic sprites.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    tag: 'Refreshing',
    spiciness: 0
  }
];

export const BRANCHES: Branch[] = [
  {
    name: 'First Gate LASU',
    address: 'Opposite LASU Main Gate, Ojo Expressway, Lagos, Nigeria',
    phone: '+2348024496408',
    mapEmbedUrl: 'https://maps.google.com/maps?q=LASU%20First%20Gate%20Lagos&t=&z=13&ie=UTF8&iwloc=&output=embed',
    mapNavUrl: 'https://maps.google.com/?q=LASU+First+Gate+Lagos',
    hours: '10:00 AM - 10:00 PM Daily',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDC6d4c4zbKkK-3dJNW3h2YkHGGqqXiT1uFEm8rF0URP5qFNbelm33N3HQkr1Ed8QtAmrmA3FKQVeFujva803OlYG8-SbKvN2ORf_aOr-Td3TYHc_GyCfjutTjDnk8Iyb_uQA0gadcBc0-J7H8-kzrC6x8hI0qpM7T0x8D-pjAimA6fprN-nW5dYv4M2WztwKnXNz5W2WBRB1icNk7TX2qkDkiJ_1VfowHhYeZkNhzksizJduGtk8nR7hWGyH_1iPlKOD4ssWlImF80'
  },
  {
    name: 'National Theatre',
    address: 'Creative Arts & Feast Wing, National Theatre, Iganmu, Surulere, Lagos, Nigeria',
    phone: '+2348024496408',
    mapEmbedUrl: 'https://maps.google.com/maps?q=National%20Theatre%20Iganmu%20Lagos&t=&z=13&ie=UTF8&iwloc=&output=embed',
    mapNavUrl: 'https://maps.google.com/?q=National+Theatre+Iganmu+Lagos',
    hours: '11:00 AM - 11:30 PM Daily',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'The Royal Charcoal Croaker',
    alt: 'Masterfully prepared charcoal grilled fish',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_KKaOGgGYhs2PATXfwVyO-4w4gkMFjXaVCEzoH0UuJFzCT58vMhkaltxxroCCo_hkIah47Od2NjuUK5So0zpXrm9QnSMOKN1IfxSdn9yzjIprPoBcrB16_H1kJFNHKdPvueYNtxZGWQskNHYmxQmP-4ET1kug9ZLzi6RTYCOV5_hzBsuEEft9tpNanVFLOSXb7icO5zhrbnWLP8KHPPTQsRtUwjAYMeDLX9dM8f_SmZxe3KxZ4d5_e5MMg3yIC2cjsL3TQm6W5ReR',
    category: 'Grilled'
  },
  {
    id: 'gal-2',
    title: 'Modern West African Dining Room',
    alt: 'Phynies Kitchen Main Dining Hall',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDC6d4c4zbKkK-3dJNW3h2YkHGGqqXiT1uFEm8rF0URP5qFNbelm33N3HQkr1Ed8QtAmrmA3FKQVeFujva803OlYG8-SbKvN2ORf_aOr-Td3TYHc_GyCfjutTjDnk8Iyb_uQA0gadcBc0-J7H8-kzrC6x8hI0qpM7T0x8D-pjAimA6fprN-nW5dYv4M2WztwKnXNz5W2WBRB1icNk7TX2qkDkiJ_1VfowHhYeZkNhzksizJduGtk8nR7hWGyH_1iPlKOD4ssWlImF80',
    category: 'Ambiance'
  },
  {
    id: 'gal-3',
    title: 'Supreme Traditional Egusi Soup',
    alt: 'Golden Egusi Soup served with fresh pounded yam',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhe1SJP8FqVHW8fpmcTWAR4W8zNsw2_YWix8ih2ARkQiPN7rTaXG3V-p4HiZp46NtCq6jndesm4O09SdjwMAIY7tSGwIeH4k-ZQHx7dseDXxOB5jcTTmebjfvU1uAEecEZDqt1m9U4exWjDmuUoZP7WnpEDrePfWwHUTsm6lcJXzVG2nwG7A4QgPa0M9kXJFlBPw0kRA3BhXfpuG8YcNM3gvNYDK86uPN10DsI5uw5T6JHq8paEfKny31rQedvG4eGykDLHHKS5Jge',
    category: 'Cuisine'
  },
  {
    id: 'gal-4',
    title: 'Lagos Firewood Party Jollof',
    alt: 'Rich red Peppered Jollof rice stack',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDyOjNOhSD9J4JbVcq1yCobQmAdGdi9ZME4UtjOtp26Y-p93Hts4RSerhFIH0EWolBSuiO4ZnWThjWzmDjyH1BQT8ewgREUakMyt4VzABCj9WzZgNt8QCsndjxIRaBlnQ5FNhkbMw1qxkzWhX3G7Dz1nhAdBgF8Q5AdA3GRcHmm_juJAJRWtEiIikBAHhEEemXDcPFRdCO-wbgNQFcBTJVlYotpMAVNvcUyKXofFDrL0BDz9bJXaLDSAD3GmXwPpGmZfXfGjSwKLmy',
    category: 'Rice'
  },
  {
    id: 'gal-5',
    title: 'Suya Roast Preparation Platter',
    alt: 'Master rub spices layered chops',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    category: 'Grilled'
  },
  {
    id: 'gal-6',
    title: 'Royal Herb Garnishes & Infused Oils',
    alt: 'Artisanal seasoning elements',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    category: 'Ambiance'
  }
];
