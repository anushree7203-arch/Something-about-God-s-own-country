import { District, FamousPlace, CultureItem, Festival, FoodItem, GalleryImage, FactItem } from "./types";

// Import custom generated images (Vite supports importing them or direct paths)
// To keep things simple and compatible, we can reference their absolute paths in src
export const districtsData: District[] = [
  {
    id: "thiruvananthapuram",
    name: "Thiruvananthapuram",
    malayalamName: "തിരുവനന്തപുരം",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80",
    description: "The capital city of Kerala, built on seven hills. It is a peaceful metropolis blending ancient heritage, majestic temples, academic institutions, and pristine coastlines.",
    capital: "Thiruvananthapuram",
    area: "2,192 km²",
    population: "3.3 Million",
    highlights: ["Sree Padmanabhaswamy Temple", "Kovalam Beach", "Ponmudi Hill Station", "Veli Tourist Village"]
  },
  {
    id: "kollam",
    name: "Kollam",
    malayalamName: "കൊല്ലം",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80",
    description: "An ancient international trading port and the gateway to Kerala's magnificent Ashtamudi backwaters. Kollam is globally renowned as the cashew processing capital of the world.",
    capital: "Kollam",
    area: "2,491 km²",
    population: "2.6 Million",
    highlights: ["Ashtamudi Lake", "Jatayu Earth's Center", "Thangassery Lighthouse", "Munroe Island"]
  },
  {
    id: "pathanamthitta",
    name: "Pathanamthitta",
    malayalamName: "പത്തനംതിട്ട",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80",
    description: "Considered the spiritual capital of Kerala, nestled amid the Western Ghats. It is a land of dense tropical forests, winding rivers, and the world-renowned Sabarimala pilgrimage.",
    capital: "Pathanamthitta",
    area: "2,637 km²",
    population: "1.2 Million",
    highlights: ["Sabarimala Temple", "Konni Eco-Tourism Elephant Camp", "Gavi Forest", "Aranmula Mirror Workshops"]
  },
  {
    id: "alappuzha",
    name: "Alappuzha",
    malayalamName: "ആലപ്പുഴ",
    image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=600&q=80",
    description: "Coined the 'Venice of the East' by Lord Curzon. Alappuzha is a labyrinth of scenic canals, backwaters, lagoons, and sandy beaches where iconic houseboats glide gracefully.",
    capital: "Alappuzha",
    area: "1,414 km²",
    population: "2.1 Million",
    highlights: ["Punnamada Backwaters", "Alappuzha Beach", "Pathiramanal Island", "Ambalappuzha Temple"]
  },
  {
    id: "kottayam",
    name: "Kottayam",
    malayalamName: "കോട്ടയം",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80",
    description: "The land of 'Letters, Latex, and Lakes'. Kottayam boasts high literacy rates, vast rubber plantations, and the gorgeous, bird-rich wetlands of Kumarakom on Vembanad Lake.",
    capital: "Kottayam",
    area: "2,208 km²",
    population: "1.9 Million",
    highlights: ["Kumarakom Bird Sanctuary", "Vembanad Lake", "Illikkal Kallu Peak", "Erumely"]
  },
  {
    id: "idukki",
    name: "Idukki",
    malayalamName: "ഇടുക്കി",
    image: "https://images.unsplash.com/photo-1508873696983-2df519f0397e?auto=format&fit=crop&w=600&q=80",
    description: "A landlocked, high-altitude district boasting the tallest peak in South India (Anamudi). Dominated by misty tea estates, deep valleys, wildlife reserves, and the massive Idukki Arch Dam.",
    capital: "Painavu",
    area: "4,358 km²",
    population: "1.1 Million",
    highlights: ["Munnar Tea Estates", "Idukki Arch Dam", "Eravikulam National Park", "Thekkady Periyar Lake"]
  },
  {
    id: "ernakulam",
    name: "Ernakulam",
    malayalamName: "എറണാകുളം",
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=600&q=80",
    description: "The dynamic commercial capital of Kerala, housing the historical seaport of Kochi. It seamlessly merges a highly modern metropolitan vibe with historic Portuguese, Dutch, and Jewish architecture.",
    capital: "Kakkanad",
    area: "3,068 km²",
    population: "3.2 Million",
    highlights: ["Fort Kochi & Chinese Fishing Nets", "Mattancherry Palace", "Marine Drive Promenade", "Cherai Beach"]
  },
  {
    id: "thrissur",
    name: "Thrissur",
    malayalamName: "തൃശ്ശൂർ",
    image: "https://images.unsplash.com/photo-1616194729177-d6b38c353a29?auto=format&fit=crop&w=600&q=80",
    description: "The undisputed cultural capital of Kerala. Thrissur is famous for hosting the majestic Thrissur Pooram, a spectacular annual assembly of decorated elephants and thunderous percussion ensembles.",
    capital: "Thrissur",
    area: "3,032 km²",
    population: "3.1 Million",
    highlights: ["Vadakkunnathan Temple", "Athirappilly Waterfalls", "Guruvayur Temple", "Kerala Kalamandalam"]
  },
  {
    id: "palakkad",
    name: "Palakkad",
    malayalamName: "പാലക്കാട്",
    image: "https://images.unsplash.com/photo-1616843413587-9e3a37f7bbd8?auto=format&fit=crop&w=600&q=80",
    description: "Often called the 'Granary of Kerala' due to its vast, sprawling paddy fields. Located in the Palakkad Gap of the Western Ghats, it features heavy mountain influence, forts, and hot winds.",
    capital: "Palakkad",
    area: "4,480 km²",
    population: "2.8 Million",
    highlights: ["Palakkad Fort", "Silent Valley National Park", "Malampuzha Dam & Gardens", "Nelliyampathy Hills"]
  },
  {
    id: "malappuram",
    name: "Malappuram",
    malayalamName: "മലപ്പുറം",
    image: "https://images.unsplash.com/photo-1618215643445-be0da20c028a?auto=format&fit=crop&w=600&q=80",
    description: "A land of rolling hills, ancient educational institutions, and intense football (soccer) culture. Rich in Islamic tradition, early literature, and natural riverine landscapes.",
    capital: "Malappuram",
    area: "3,550 km²",
    population: "4.1 Million",
    highlights: ["Kottakkal Arya Vaidya Sala", "Teak Museum Nilambur", "Kadalundi Bird Sanctuary", "Ponnani Port"]
  },
  {
    id: "kozhikode",
    name: "Kozhikode",
    malayalamName: "കോഴിക്കോട്",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80",
    description: "Historically known as Calicut, the legendary 'City of Spices' where Portuguese explorer Vasco da Gama first stepped ashore in 1498. Today, it is celebrated for its extraordinary culinary history.",
    capital: "Kozhikode",
    area: "2,344 km²",
    population: "3.0 Million",
    highlights: ["Kappad Beach", "SM Street (Sweetmeat Street)", "Kozhikode Beach & Pier", "Thusharagiri Waterfalls"]
  },
  {
    id: "wayanad",
    name: "Wayanad",
    malayalamName: "വയനാട്",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
    description: "A stunning high-altitude district marked by ancient petroglyphs, expansive spice plantations, deep valleys, high waterfalls, and a heavy tribal culture deeply intertwined with nature.",
    capital: "Kalpetta",
    area: "2,131 km²",
    population: "0.8 Million",
    highlights: ["Edakkal Caves", "Banasura Sagar Dam", "Chembra Peak", "Kuruva Island"]
  },
  {
    id: "kannur",
    name: "Kannur",
    malayalamName: "കണ്ണൂർ",
    image: "https://images.unsplash.com/photo-1632381273902-861c856ff255?auto=format&fit=crop&w=600&q=80",
    description: "The land of Theyyam, handlooms, and ancient military history. Kannur is renowned for its golden beaches, unique ritualistic performing arts, and a proud culture of folk songs.",
    capital: "Kannur",
    area: "1,961 km²",
    population: "2.5 Million",
    highlights: ["Theyyam Performances", "St. Angelo Fort", "Muzhappilangad Drive-in Beach", "Payyambalam Beach"]
  },
  {
    id: "kasaragod",
    name: "Kasaragod",
    malayalamName: "കാസർഗോഡ്",
    image: "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?auto=format&fit=crop&w=600&q=80",
    description: "The northernmost district of Kerala, characterized by towering coastal forts, red hills, backwaters, and an incredible linguistic diversity where over seven languages are spoken.",
    capital: "Kasaragod",
    area: "1,992 km²",
    population: "1.3 Million",
    highlights: ["Bekal Fort", "Ananthapura Lake Temple", "Ranipuram Hills", "Valiyaparamba Backwaters"]
  }
];

export const famousPlacesData: FamousPlace[] = [
  {
    id: "munnar",
    name: "Munnar",
    image: "https://images.unsplash.com/photo-1555899434-94d1b6846f5c?auto=format&fit=crop&w=800&q=80",
    category: "Hill Station",
    description: "An enchanting hill station located at 1,600 meters above sea level. Munnar is characterized by vast rolling hills of neat emerald tea estates, mist-laden valleys, roaring waterfalls, and endangered wildlife like the Nilgiri Tahr.",
    location: "Idukki District",
    bestTimeToVisit: "September to May"
  },
  {
    id: "alappuzha",
    name: "Alappuzha",
    image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80",
    category: "Backwaters",
    description: "Renowned as the backwater capital of Kerala. Glide along narrow network canals bordered by coconut groves in a beautifully crafted traditional houseboat. Experience peaceful village life, birdlife, and the magic of calm, shimmering lagoons.",
    location: "Alappuzha District",
    bestTimeToVisit: "November to February"
  },
  {
    id: "kochi",
    name: "Kochi",
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=800&q=80",
    category: "Heritage",
    description: "The Queen of the Arabian Sea. Kochi is a historical melting pot where you can stroll among iconic 14th-century Chinese fishing nets, explore the ancient narrow alleys of Jewish Town, and see Dutch-Portuguese colonial architecture.",
    location: "Ernakulam District",
    bestTimeToVisit: "October to March"
  },
  {
    id: "wayanad",
    name: "Wayanad",
    image: "https://images.unsplash.com/photo-1593693411515-c202e974fe08?auto=format&fit=crop&w=800&q=80",
    category: "Wildlife",
    description: "A misty highland sanctuary situated in the Western Ghats. Discover ancient rock engravings at Edakkal Caves, trek to the heart-shaped lake at Chembra Peak, explore wildlife reserves, and find absolute calm among tea, coffee, and spice groves.",
    location: "Wayanad District",
    bestTimeToVisit: "October to May"
  },
  {
    id: "varkala",
    name: "Varkala",
    image: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=800&q=80",
    category: "Beach",
    description: "A gorgeous, cliffside beach destination famous for its unique geological formations. Dramatic red laterite cliffs tower right beside the Arabian Sea coastline. The beach below is famous for its natural mineral springs believed to have holy healing powers.",
    location: "Thiruvananthapuram District",
    bestTimeToVisit: "November to March"
  },
  {
    id: "kovalam",
    name: "Kovalam",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80",
    category: "Beach",
    description: "One of India's oldest and most iconic beach resorts. Composed of three adjacent crescent beaches, the most famous being Lighthouse Beach, which features a majestic red-and-white striped lighthouse overlooking the vast, pristine bay.",
    location: "Thiruvananthapuram District",
    bestTimeToVisit: "September to March"
  },
  {
    id: "thekkady",
    name: "Thekkady",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    category: "Wildlife",
    description: "Home to the Periyar National Park, one of India's finest tiger and elephant reserves. Take a peaceful early-morning boat cruise across the artificial lake to spot wild herds drinking by the water's edge, surrounded by rich spice plantations.",
    location: "Idukki District",
    bestTimeToVisit: "September to April"
  },
  {
    id: "bekal",
    name: "Bekal",
    image: "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?auto=format&fit=crop&w=800&q=80",
    category: "Heritage",
    description: "Renowned for its keyhole-shaped 17th-century coastal fort that juts into the Arabian Sea. Bekal offers beautiful stone pathways, green lawns, and panoramic ocean vistas, encapsulating historical romance and coastal grandeur.",
    location: "Kasaragod District",
    bestTimeToVisit: "October to March"
  }
];

export const cultureData: CultureItem[] = [
  {
    id: "kathakali",
    name: "Kathakali",
    image: "https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&w=600&q=80",
    description: "A highly stylized, 300-year-old classical dance-drama from Kerala. It is renowned for its exceptionally heavy, detailed multi-colored face makeup (Pacha, Katti, Kari, Minukku), towering ornaments, and magnificent expressions ('navarasas') that retell sacred epic tales.",
    origin: "Temple Courtyards of Kerala",
    keyFeature: "Intricate eye gestures and facial muscle control to portray deep drama."
  },
  {
    id: "mohiniyattam",
    name: "Mohiniyattam",
    image: "https://images.unsplash.com/photo-1614713570451-b0db0a1122be?auto=format&fit=crop&w=600&q=80",
    description: "Literally meaning the 'Dance of the Enchantress'. It is a solo classical dance characterized by swaying, graceful movements, delicate footwork, and peaceful expressions. Dancers traditionally wear gorgeous off-white Kasavu sarees with striking gold borders.",
    origin: "Royal Courts and Temples of South Kerala",
    keyFeature: "Lyrical fluid movements reminiscent of coconut leaves swaying in backwater winds."
  },
  {
    id: "theyyam",
    name: "Theyyam",
    image: "https://images.unsplash.com/photo-1632381273902-861c856ff255?auto=format&fit=crop&w=600&q=80",
    description: "An ancient, highly intense ritual art form native to North Kerala (Malabar). Performers wear massive, complex masks, colorful wooden headpieces, and vivid body paints. On stage, the performer is believed to transcend human form and embody the deity itself.",
    origin: "Sacred Groves (Kavus) of Malabar Region",
    keyFeature: "A hypnotic blend of folk dance, intense percussion, mime, and spiritual trance."
  },
  {
    id: "kalaripayattu",
    name: "Kalaripayattu",
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=600&q=80",
    description: "Acknowledged as one of the oldest, most sophisticated martial art forms in existence. It integrates animal-inspired acrobatic jumps, sweeps, strikes, and dangerous weapon training (including sword, shield, and flexible steel blades) in a sacred sand arena (Kalari).",
    origin: "Ancient warrior guilds of Kerala",
    keyFeature: "Total body flexibility, absolute focus, and deep knowledge of energy points (marma)."
  }
];

export const festivalsData: Festival[] = [
  {
    id: "onam",
    name: "Onam",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80",
    description: "The grand state festival of Kerala, spanning ten days of joy. It celebrates the harvest season and welcomes the spirit of the benevolent mythological King Mahabali. Families decorate thresholds with complex flower mats (Pookalam) and feast together.",
    timing: "Chingam month (August - September)",
    keyRitual: "Onasadya (grand 26-dish leaf banquet) and traditional group dances like Thiruvathirakali."
  },
  {
    id: "vishu",
    name: "Vishu",
    image: "https://images.unsplash.com/photo-1541014741259-df5290bc5087?auto=format&fit=crop&w=600&q=80",
    description: "The astronomical New Year festival of Kerala. It signifies hope, light, and new beginnings. The morning begins in absolute darkness, where family members are blindfolded and guided to view the 'Vishukkani' - a rich arrangement of auspicious golden items first.",
    timing: "Medam month (mid-April)",
    keyRitual: "Vishukkani (viewing the golden harvest setup), Vishukaineetam (gifting coins), and bursting crackers."
  },
  {
    id: "thrissur-pooram",
    name: "Thrissur Pooram",
    image: "https://images.unsplash.com/photo-1616194729177-d6b38c353a29?auto=format&fit=crop&w=600&q=80",
    description: "The undisputed 'Pooram of all Poorams'. Held at the Vadakkunnathan Temple, this monumental festival brings together two massive rival temple factions. They line up thirty beautifully caparisoned elephants facing each other amidst a ocean of millions of spectators.",
    timing: "Meda month (April - May)",
    keyRitual: "Kudamattom (rhythmic, rapid swapping of decorative umbrellas) and thunderous 'Panchavadyam' drums."
  },
  {
    id: "nehru-trophy-boat-race",
    name: "Nehru Trophy Boat Race",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80",
    description: "The world-famous snake boat (Chundan Vallam) racing event. Over a hundred rowers sit in single file along narrow, 100-foot-long wooden boats, rowing in fierce, synchronized rhythm to the thunderous chants of traditional boat songs (Vanchippattu).",
    timing: "Second Saturday of August",
    keyRitual: "Competitive rowers splashing water in high unison, competing for the coveted silver trophy."
  }
];

export const foodData: FoodItem[] = [
  {
    id: "sadya",
    name: "Sadya",
    image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=600&q=80",
    description: "The ultimate traditional Kerala banquet, served meticulously on a fresh green banana leaf. Over 24 unique vegetarian preparations—including spicy pickles, crisp banana chips, stews, and chutneys—are served in a strict traditional order around a mound of local red rice.",
    type: "Vegetarian",
    ingredients: ["Red Rice", "Coconut", "Curd", "Banana Chips", "Sambhar", "Avial", "Olan", "Thoran"]
  },
  {
    id: "appam",
    name: "Appam with Stew",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80",
    description: "A highly beloved breakfast staple. Appams are bowl-shaped pancakes fermented with yeast or local coconut toddy, featuring a soft, thick, spongy cloud-like center and paper-thin, crispy, laced borders. Served with a rich coconut milk stew of vegetables or meat.",
    type: "Vegetarian",
    ingredients: ["Rice Flour", "Coconut Milk", "Yeast/Toddy", "Potatoes & Carrots for Stew", "Spices"]
  },
  {
    id: "puttu",
    name: "Puttu & Kadala Curry",
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=600&q=80",
    description: "Steamed cylinders of coarsely ground rice flour layered heavily with fresh grated coconut, cooked in a hollow bamboo or metal cylinder. It is served with a dark, deeply spiced, and slow-roasted coconut curry of black chickpeas (Kadala).",
    type: "Vegetarian",
    ingredients: ["Rice Powder", "Grated Coconut", "Black Chickpeas", "Roasted Spices", "Onions"]
  },
  {
    id: "kerala-parotta",
    name: "Kerala Parotta with Curry",
    image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=600&q=80",
    description: "A highly popular street food and culinary masterpiece. This layered flatbread is made by stretching refined flour dough into thin ribbons, coiling them, and griddling. It is beautifully flaky, soft, and elastic, traditionally enjoyed with a fiery local curry.",
    type: "Non-Vegetarian",
    ingredients: ["Refined Wheat Flour (Maida)", "Oil", "Eggs (Optional)", "Rich Spicy Curry Sauce", "Meat/Vegetables"]
  },
  {
    id: "fish-curry",
    name: "Kerala Fish Curry",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80",
    description: "A fiery red, extremely aromatic fish preparation cooked slowly in earthenware pots ('meen chatti'). The soul of this dish is 'Kudampuli' (malabar tamarind), which gives it a rich, sour, tangy bite, perfectly balancing the spicy red chili paste.",
    type: "Non-Vegetarian",
    ingredients: ["Seafood Fish (Kingfish/Sardines)", "Kudampuli", "Kashmiri Red Chili", "Ginger", "Coconut Oil", "Curry Leaves"]
  },
  {
    id: "payasam",
    name: "Payasam",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=600&q=80",
    description: "The ultimate dessert crowning every festive occasion. It is a sweet, rich pudding made either with milk and sugar (Ada Pradhaman) or a dark, slow-melted jaggery syrup combined with thick coconut milk. Heavily garnished with cashews, raisins, and roasted coconut bits.",
    type: "Sweet",
    ingredients: ["Rice Ada or Vermicelli", "Jaggery or Sugar", "Coconut Milk or Cow's Milk", "Ghee", "Cashew Nuts & Cardamom"]
  }
];

export const galleryData: GalleryImage[] = [
  {
    id: "g1",
    url: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80",
    caption: "A quiet afternoon on Alappuzha Backwaters",
    category: "Nature",
    aspectRatio: "3/2"
  },
  {
    id: "g2",
    url: "https://images.unsplash.com/photo-1593693411515-c202e974fe08?auto=format&fit=crop&w=800&q=80",
    caption: "Mist floating over the green rolling hills of Munnar",
    category: "Nature",
    aspectRatio: "3/2"
  },
  {
    id: "g3",
    url: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=800&q=80",
    caption: "Golden hour sunset coloring the red cliffs of Varkala",
    category: "Nature",
    aspectRatio: "3/2"
  },
  {
    id: "g4",
    url: "https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&w=800&q=80",
    caption: "Detailed expressions of a legendary Kathakali dancer",
    category: "Culture",
    aspectRatio: "3/4"
  },
  {
    id: "g5",
    url: "https://images.unsplash.com/photo-1616194729177-d6b38c353a29?auto=format&fit=crop&w=800&q=80",
    caption: "Elephants aligned during the Thrissur Pooram assembly",
    category: "Culture",
    aspectRatio: "4/5"
  },
  {
    id: "g6",
    url: "https://images.unsplash.com/photo-1632381273902-861c856ff255?auto=format&fit=crop&w=800&q=80",
    caption: "The spiritual intense eyes of a Theyyam artist",
    category: "Culture",
    aspectRatio: "4/5"
  },
  {
    id: "g7",
    url: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=800&q=80",
    caption: "A sumptuous grand Onam Sadya served on banana leaf",
    category: "Food",
    aspectRatio: "3/2"
  },
  {
    id: "g8",
    url: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=800&q=80",
    caption: "Perfect hot flaky layers of Kerala parotta",
    category: "Food",
    aspectRatio: "3/4"
  },
  {
    id: "g9",
    url: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
    caption: "The rhythmic fury of the Nehru Trophy Boat Race",
    category: "Life",
    aspectRatio: "3/2"
  },
  {
    id: "g10",
    url: "https://images.unsplash.com/photo-1616843413587-9e3a37f7bbd8?auto=format&fit=crop&w=800&q=80",
    caption: "Farmers working in the endless paddy fields of Palakkad",
    category: "Life",
    aspectRatio: "3/2"
  }
];

export const factsData: FactItem[] = [
  {
    id: "districts",
    label: "Districts",
    value: 14,
    suffix: "",
    description: "Each representing unique landscapes, rich dialects, and cultural micro-traditions."
  },
  {
    id: "coastline",
    label: "Coastline",
    value: 590,
    suffix: " km",
    description: "Flanked by the turquoise Arabian Sea with spectacular beaches, cliffs, and ancient ports."
  },
  {
    id: "rivers",
    label: "Rivers",
    value: 44,
    suffix: "",
    description: "Interweaving the geography with water webs, giving rise to lush fields and backwaters."
  },
  {
    id: "literacy",
    label: "Literacy Rate",
    value: 96,
    suffix: "%",
    description: "The highest in India, championing universal education and historical social reform."
  },
  {
    id: "tourists",
    label: "Annual Tourists",
    value: 18,
    suffix: "M+",
    description: "Global travelers arriving to seek Ayurveda, wellness, pristine hills, and heritage."
  }
];
