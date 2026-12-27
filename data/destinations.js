/* Explore India - destination data */

const SITE_MEDIA = {
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Pangong_Tso_at_Sunrise.jpg/1280px-Pangong_Tso_at_Sunrise.jpg',
    alt: 'Golden sunrise illuminating Pangong Tso lake and rugged Himalayan peaks in Ladakh, India'
  },
  about1: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/20191219_Fort_Amber%2C_Amer%2C_Jaipur_0955_9481.jpg/1280px-20191219_Fort_Amber%2C_Amer%2C_Jaipur_0955_9481.jpg',
    alt: 'Amber Fort rising above Maota Lake on a sunlit sandstone hill near Jaipur, Rajasthan'
  },
  about2: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Kumarkom.jpg/1280px-Kumarkom.jpg',
    alt: 'Calm palm-fringed backwaters of Kumarakom in Kerala at golden hour'
  }
};

const POPULAR_HIGHLIGHTS = [
  {
    id: 'pop-kashmir',
    name: 'Kashmir',
    targetState: 'Jammu & Kashmir',
    region: 'North India',
    tagline: 'Alpine meadows, mirror lakes, cedar valleys, and timeless Mughal gardens.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/LiddarRiverJhelum.jpeg/1280px-LiddarRiverJhelum.jpeg',
    imageAlt: 'Crystal-clear Lidder River flowing through pine valleys near Pahalgam in Kashmir'
  },
  {
    id: 'pop-goa',
    name: 'Goa',
    targetState: 'Goa',
    region: 'West India',
    tagline: 'Golden coastlines, Portuguese-era forts, and relaxed seaside villages.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Fort_aguada.jpg',
    imageAlt: 'Historic Fort Aguada overlooking the Arabian Sea in Goa'
  },
  {
    id: 'pop-kerala',
    name: 'Kerala',
    targetState: 'Kerala',
    region: 'South India',
    tagline: 'Houseboat backwaters, red cliff beaches, spice hills, and misty estates.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Varkala_beach_from_above.jpg/1280px-Varkala_beach_from_above.jpg',
    imageAlt: 'Aerial view of dramatic coastal cliffs and golden sand at Varkala Beach, Kerala'
  },
  {
    id: 'pop-rajasthan',
    name: 'Rajasthan',
    targetState: 'Rajasthan',
    region: 'West India',
    tagline: 'Hilltop citadels, shimmering lakes, desert dunes, and vibrant folk traditions.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/9/99/Mehrangarh_Fort_sanhita.jpg',
    imageAlt: 'Imposing Mehrangarh Fort rising high above the blue city of Jodhpur, Rajasthan'
  },
  {
    id: 'pop-ladakh',
    name: 'Ladakh',
    targetState: 'Ladakh',
    region: 'North India',
    tagline: 'High-altitude desert valleys, ancient cliff monasteries, and turquoise lakes.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/5_Nubra_valley.jpg/1280px-5_Nubra_valley.jpg',
    imageAlt: 'Dramatic desert peaks and braided river valley in Nubra, Ladakh'
  },
  {
    id: 'pop-meghalaya',
    name: 'Meghalaya',
    targetState: 'Meghalaya',
    region: 'Northeast India',
    tagline: 'Abode of clouds with plunge waterfalls, living root bridges, and clear rivers.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/NohKaLikai_Falls_V2_Wiki.jpg/1280px-NohKaLikai_Falls_V2_Wiki.jpg',
    imageAlt: 'Nohkalikai Falls plunging dramatically down green cliffs near Cherrapunji, Meghalaya'
  }
];

const DESTINATIONS = [
  // North India
  {
    id: 'taj-mahal',
    name: 'Taj Mahal',
    city: 'Agra',
    state: 'Uttar Pradesh',
    region: 'North India',
    category: 'Historical Places',
    categories: ['Historical Places', 'Cultural Destinations'],
    shortDescription: 'An ivory-white marble mausoleum on the Yamuna riverbank celebrating Mughal symmetry and love.',
    description: 'Built between 1631 and 1648 by Emperor Shah Jahan in memory of Mumtaz Mahal, the Taj Mahal blends Persian, Islamic, and Indian architectural traditions inside formal charbagh gardens and reflecting pools.',
    significance: 'A UNESCO World Heritage Site and one of the New Seven Wonders of the World, the monument represents the pinnacle of Mughal pietra dura inlay artistry.',
    attractions: ['Agra Fort', 'Mehtab Bagh', 'Tomb of Itimad-ud-Daulah', 'Fatehpur Sikri'],
    bestTime: 'October to March',
    localFood: ['Agra Petha', 'Bedai & Jalebi', 'Mughlai Kebabs'],
    facts: [
      'Its white Makrana marble appears pinkish at sunrise, bright white at noon, and golden under moonlight.',
      'The four minarets lean very slightly outward to protect the main dome during earthquakes.',
      'Semi-precious stones such as jasper, jade, and lapis lazuli were inlaid into the walls by hand.'
    ],
    mapsQuery: 'Taj Mahal, Agra, Uttar Pradesh, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/1280px-Taj_Mahal_%28Edited%29.jpeg',
    imageAlt: 'White marble dome and minarets of the Taj Mahal framed against clear blue skies in Agra'
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    city: 'Jaipur',
    state: 'Rajasthan',
    region: 'North India',
    category: 'Cultural Destinations',
    categories: ['Historical Places', 'Cultural Destinations'],
    shortDescription: 'India’s famed Pink City of honeycombed palaces, Rajput hill forts, and bustling craft bazaars.',
    description: 'Founded in 1727 by Maharaja Sawai Jai Singh II, Jaipur is renowned for its terracotta-pink walled old city, geometric town planning, soaring hilltop forts, and heritage havelis.',
    significance: 'A UNESCO World Heritage City shaped by astronomer-king Jai Singh II, Jaipur anchors India’s Golden Triangle and preserves centuries of block-printing, gemstone cutting, and miniature painting.',
    attractions: ['Hawa Mahal', 'Amber Fort', 'Jantar Mantar', 'City Palace'],
    bestTime: 'October to March',
    localFood: ['Dal Baati Churma', 'Pyaz Kachori', 'Ghewar'],
    facts: [
      'Hawa Mahal features 953 small latticed windows designed to let cool breezes circulate through the palace.',
      'The entire old city was painted terracotta pink in 1876 to welcome visiting royalty, a tradition kept alive today.',
      'Jantar Mantar houses the world’s largest stone sundial, accurate to within two seconds.'
    ],
    mapsQuery: 'Hawa Mahal, Jaipur, Rajasthan, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg/1280px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg',
    imageAlt: 'Intricate terracotta-pink sandstone facade and latticed windows of Hawa Mahal in Jaipur'
  },
  {
    id: 'manali',
    name: 'Manali',
    city: 'Manali',
    state: 'Himachal Pradesh',
    region: 'North India',
    category: 'Hill Stations',
    categories: ['Hill Stations', 'Mountains', 'Wildlife & Nature'],
    shortDescription: 'A scenic Kullu Valley town wrapped in deodar forests, apple orchards, and snow-dusted peaks.',
    description: 'Nestled along the Beas River at around 2,050 meters, Manali pairs relaxed riverside cafés and wooden Himachali temples with high-altitude drives toward Solang Valley and Rohtang Pass.',
    significance: 'Named after the sage Manu, Manali is a historic gateway connecting the Kullu Valley to Lahaul, Spiti, and Ladakh across dramatic Himalayan passes.',
    attractions: ['Solang Valley', 'Hadimba Devi Temple', 'Old Manali', 'Jogini Waterfall'],
    bestTime: 'March to June & Oct to Feb',
    localFood: ['Siddu', 'Himachali Dham', 'Fresh River Trout'],
    facts: [
      'The 16th-century Hadimba Temple is built around a natural cave beneath towering cedar trees.',
      'Nearby Atal Tunnel connects Manali to Lahaul Valley year-round at over 3,000 meters elevation.',
      'Spring turns the valley into a canopy of white and pink apple blossoms.'
    ],
    mapsQuery: 'Manali, Himachal Pradesh, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Manali_City.jpg/1280px-Manali_City.jpg',
    imageAlt: 'Scenic view of Manali valley backed by forested ridges and snow-capped Himalayan peaks'
  },
  {
    id: 'shimla',
    name: 'Shimla',
    city: 'Shimla',
    state: 'Himachal Pradesh',
    region: 'North India',
    category: 'Hill Stations',
    categories: ['Hill Stations', 'Historical Places'],
    shortDescription: 'A charming ridge-top hill station with colonial timber architecture and pine-scented promenades.',
    description: 'Stretched across seven forested hills, Shimla combines pedestrian Mall Road strolls, heritage churches, panoramic sunrise viewpoints, and the beloved narrow-gauge toy train winding up from Kalka.',
    significance: 'Once the summer capital of British India, Shimla retains a rich collection of neo-Gothic and Tudor buildings alongside revered Hindu shrines.',
    attractions: ['The Ridge', 'Christ Church', 'Jakhoo Temple', 'Kalka–Shimla Railway'],
    bestTime: 'March to June & Dec to Jan',
    localFood: ['Chana Madra', 'Babru', 'Hot Apple Strudel'],
    facts: [
      'The Kalka–Shimla Railway passes through over 100 tunnels and 800 bridges and is a UNESCO World Heritage route.',
      'Central Mall Road is closed to regular motor traffic, keeping it calm for evening walks.',
      'Winter snowfall transforms Christ Church and The Ridge into a classic Himalayan postcard.'
    ],
    mapsQuery: 'Shimla, Himachal Pradesh, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Landscape_of_Shimla_%2C_Himachal_Pradesh.jpg/1280px-Landscape_of_Shimla_%2C_Himachal_Pradesh.jpg',
    imageAlt: 'Hillside houses and forested mountain ridges stretching across Shimla in Himachal Pradesh'
  },
  {
    id: 'dal-lake',
    name: 'Dal Lake',
    city: 'Srinagar',
    state: 'Jammu & Kashmir',
    region: 'North India',
    category: 'Lakes & Waterfalls',
    categories: ['Lakes & Waterfalls', 'Mountains', 'Cultural Destinations'],
    shortDescription: 'Srinagar’s jewel lake famous for carved wooden houseboats, floating gardens, and shikara rides.',
    description: 'Encircled by the Zabarwan mountains, Dal Lake forms the heart of Srinagar. Dawn brings drifting flower and vegetable markets while lotus blooms and golden reflections paint the water at dusk.',
    significance: 'Linked to centuries of Kashmiri craftsmanship and Mughal garden planning, the lake sustains vibrant floating communities and traditional woodcarving.',
    attractions: ['Shalimar Bagh', 'Nishat Bagh', 'Hazratbal Shrine', 'Floating Vegetable Market'],
    bestTime: 'April to October',
    localFood: ['Kashmiri Kahwa', 'Rogan Josh', 'Nadru Yakhni'],
    facts: [
      'Man-made floating islands called Rad are woven from lake reeds and rich silt to grow vegetables.',
      'Intricately carved walnut-wood houseboats have hosted travelers on the lake for more than a century.',
      'Parts of Dal Lake can freeze over during Kashmir’s crisp peak winter months.'
    ],
    mapsQuery: 'Dal Lake, Srinagar, Jammu and Kashmir, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Dal_Lake_Hazratbal_Srinagar.jpg/1280px-Dal_Lake_Hazratbal_Srinagar.jpg',
    imageAlt: 'Tranquil waters of Dal Lake framed by mountains and the white dome of Hazratbal Shrine in Srinagar'
  },
  {
    id: 'leh-ladakh',
    name: 'Leh',
    city: 'Leh',
    state: 'Ladakh',
    region: 'North India',
    category: 'Mountains',
    categories: ['Mountains', 'Cultural Destinations', 'Religious Places'],
    shortDescription: 'A crisp high-altitude capital framed by jagged brown peaks, whitewashed stupas, and monasteries.',
    description: 'Perched at 3,524 meters in the upper Indus Valley, Leh blends Tibetan-Buddhist hospitality, dramatic trans-Himalayan skies, mud-brick palace ruins, and sweeping mountain passes.',
    significance: 'Historically a key crossroads on the ancient Silk Route caravans between Tibet, Kashmir, and Central Asia, Leh preserves living Himalayan Buddhist traditions.',
    attractions: ['Shanti Stupa', 'Leh Palace', 'Thiksey Monastery', 'Hall of Fame'],
    bestTime: 'May to September',
    localFood: ['Thukpa', 'Ladakhi Momos', 'Skyu'],
    facts: [
      'Ladakh receives very little annual rainfall, making it one of the highest cold deserts in the world.',
      'Nine-story Leh Palace shares architectural inspiration with the Potala Palace in Lhasa.',
      'Travelers typically spend the first two days resting to acclimatize comfortably to the altitude.'
    ],
    mapsQuery: 'Leh, Ladakh, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Leh_City_seen_from_Shanti_Stupa.JPG/1280px-Leh_City_seen_from_Shanti_Stupa.JPG',
    imageAlt: 'Panoramic view of Leh town and distant snow-tipped mountains photographed from Shanti Stupa'
  },
  {
    id: 'amritsar-golden-temple',
    name: 'Golden Temple',
    city: 'Amritsar',
    state: 'Punjab',
    region: 'North India',
    category: 'Religious Places',
    categories: ['Religious Places', 'Historical Places', 'Cultural Destinations'],
    shortDescription: 'Sikhism’s serene gilded sanctuary floating at the center of the reflective Amrit Sarovar pool.',
    description: 'Harmandir Sahib, luminous in gold leaf and marble, welcomes visitors of every faith day and night with continuous sacred music (Gurbani) and extraordinary warmth.',
    significance: 'Completed in 1604 by Guru Arjan Dev, the temple embodies humility, equality, and selfless service — featuring four entrances symbolizing openness to all four directions.',
    attractions: ['Jallianwala Bagh', 'Partition Museum', 'Akal Takht', 'Wagah Border'],
    bestTime: 'October to March',
    localFood: ['Amritsari Kulcha', 'Langar Prasad', 'Punjabi Lassi'],
    facts: [
      'Its community kitchen (langar) serves free vegetarian meals to roughly 50,000–100,000 visitors daily.',
      'The upper dome and facade are covered with real gold foil over copper plates.',
      'Marble walkways surrounding the pool are washed gently by volunteers throughout the night.'
    ],
    mapsQuery: 'Golden Temple, Amritsar, Punjab, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/The_Golden_Temple_of_Amrithsar_7.jpg/1280px-The_Golden_Temple_of_Amrithsar_7.jpg',
    imageAlt: 'Golden Temple (Harmandir Sahib) gleaming over calm water in Amritsar, Punjab'
  },
  {
    id: 'rishikesh',
    name: 'Rishikesh',
    city: 'Rishikesh',
    state: 'Uttarakhand',
    region: 'North India',
    category: 'Religious Places',
    categories: ['Religious Places', 'Mountains', 'Lakes & Waterfalls'],
    shortDescription: 'Himalayan river town where emerald Ganges waters meet suspension bridges, yoga, and rafting.',
    description: 'Set at the foothills of the Garhwal Himalayas, Rishikesh pairs peaceful ashrams and twilight Ganga Aarti ceremonies with thrilling white-water rapids and forest trails.',
    significance: 'Long revered as the "Yoga Capital of the World", Rishikesh sits where the sacred Ganges leaves the mountains and enters the northern plains.',
    attractions: ['Triveni Ghat', 'Ram Jhula', 'Parmarth Niketan', 'Neer Garh Waterfall'],
    bestTime: 'September to November & Feb to May',
    localFood: ['Aloo Puri', 'Sattvic Thali', 'Herbal Masala Chai'],
    facts: [
      'The historic Lakshman Jhula suspension bridge area inspired iconic panoramic river views for decades.',
      'Rishikesh is a strictly vegetarian, alcohol-free pilgrimage town fostering a calm atmosphere.',
      'River rafting stretches span calm family floats to exciting Grade III–IV rapids.'
    ],
    mapsQuery: 'Rishikesh, Uttarakhand, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Rishikesh-Lakshman_Jhula_by_Kaustubh_Nayyar.jpg/1280px-Rishikesh-Lakshman_Jhula_by_Kaustubh_Nayyar.jpg',
    imageAlt: 'Lakshman Jhula suspension bridge crossing the emerald Ganges River in Rishikesh'
  },
  {
    id: 'haridwar',
    name: 'Haridwar',
    city: 'Haridwar',
    state: 'Uttarakhand',
    region: 'North India',
    category: 'Religious Places',
    categories: ['Religious Places', 'Cultural Destinations'],
    shortDescription: 'One of India’s oldest living pilgrimage cities, illuminated nightly by floating oil lamps.',
    description: 'Every dusk at Har Ki Pauri ghat, hundreds of devotees gather beside the swift Ganges to chant hymns and release glowing leaf-boats filled with flowers and diyas.',
    significance: 'Translating to "Gateway to God", Haridwar is among the seven holiest Hindu cities (Sapta Puri) and hosts the massive Kumbh Mela every twelve years.',
    attractions: ['Har Ki Pauri', 'Mansa Devi Temple', 'Chandi Devi Temple', 'Bharat Mata Mandir'],
    bestTime: 'October to April',
    localFood: ['Kachori Sabzi', 'Malpua', 'Rabri'],
    facts: [
      'Pilgrims take a sacred dip in the Brahma Kund pool at Har Ki Pauri beneath a tall clock tower.',
      'Cable cars climb both Mansa Devi and Chandi Devi hills for sweeping views over the river.',
      'The evening Ganga Aarti draws travelers from around the world for its hypnotic bells and fire lamps.'
    ],
    mapsQuery: 'Har Ki Pauri, Haridwar, Uttarakhand, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/0f/Evening_view_of_Har-ki-Pauri%2C_Haridwar.jpg',
    imageAlt: 'Golden twilight illumination reflecting off the Ganges steps at Har Ki Pauri in Haridwar'
  },
  {
    id: 'mussoorie',
    name: 'Mussoorie',
    city: 'Mussoorie',
    state: 'Uttarakhand',
    region: 'North India',
    category: 'Hill Stations',
    categories: ['Hill Stations', 'Mountains', 'Lakes & Waterfalls'],
    shortDescription: 'The Queen of the Hills overlooking the Doon Valley with misty ridges and forest walks.',
    description: 'Perched along a green horseshoe ridge at 2,000 meters above Dehradun, Mussoorie delights visitors with tranquil Landour lanes, old bakeries, waterfalls, and winter snow views.',
    significance: 'Developed in the 19th century as a mountain retreat, Mussoorie has long attracted writers, naturalists, and Himalayan trekkers.',
    attractions: ['Kempty Falls', 'Gun Hill', 'Camel’s Back Road', 'Landour'],
    bestTime: 'March to June & Sep to Nov',
    localFood: ['Aloo Ke Gutke', 'Tibetan Momos', 'Landour Bakery Treats'],
    facts: [
      'Camel’s Back Road gets its name from a natural rock outcrop resembling a camel’s hump.',
      'On crisp clear mornings after rain, the bright "winterline" horizon glow appears above the plains.',
      'Nearby Lal Tibba is the highest point in Mussoorie, offering telescope views toward Bandarpoonch peaks.'
    ],
    mapsQuery: 'Mussoorie, Uttarakhand, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Mussoorie_Snow_Over_Dehradun_%2814831297545%29.jpg/1280px-Mussoorie_Snow_Over_Dehradun_%2814831297545%29.jpg',
    imageAlt: 'Snow-dusted slopes and misty valley panorama viewed from Mussoorie in Uttarakhand'
  },
  {
    id: 'varanasi-ghats',
    name: 'Varanasi Ghats',
    city: 'Varanasi',
    state: 'Uttar Pradesh',
    region: 'North India',
    category: 'Cultural Destinations',
    categories: ['Religious Places', 'Cultural Destinations', 'Historical Places'],
    shortDescription: 'Timeless stone riverfront steps lined with glowing evening rituals, wooden boats, and silk looms.',
    description: 'Stretching for kilometers along the curving western bank of the Ganges, Varanasi’s 80+ ghats awaken before dawn to temple bells, morning yoga, and gliding rowboats.',
    significance: 'Recognized as one of the world’s oldest continuously inhabited cities, Varanasi has been a beacon of Hindu philosophy, classical music, and Sanskrit learning for millennia.',
    attractions: ['Dashashwamedh Ghat', 'Kashi Vishwanath Corridor', 'Assi Ghat', 'Sarnath'],
    bestTime: 'October to March',
    localFood: ['Banarasi Paan', 'Kachori Sabzi', 'Malaiyo (Winter)'],
    facts: [
      'Sunrise boat rides from Assi Ghat offer a serene panorama of sandstone palaces mirrored in the river.',
      'Nearby Sarnath is where Gautama Buddha delivered his first sermon.',
      'Banarasi silk brocade weaving has passed through artisan families for centuries.'
    ],
    mapsQuery: 'Dashashwamedh Ghat, Varanasi, Uttar Pradesh, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Dasaswamedh_ghat-varanasi_india-andres_larin.jpg/1280px-Dasaswamedh_ghat-varanasi_india-andres_larin.jpg',
    imageAlt: 'Colorful wooden boats anchored along the historic sandstone steps of Dashashwamedh Ghat in Varanasi'
  },
  {
    id: 'new-delhi-heritage',
    name: 'India Gate & New Delhi',
    city: 'New Delhi',
    state: 'Delhi',
    region: 'North India',
    category: 'Historical Places',
    categories: ['Historical Places', 'Cultural Destinations'],
    shortDescription: 'Grand sandstone war memorial and tree-lined boulevards anchoring India’s vibrant capital.',
    description: 'New Delhi fuses majestic ceremonial avenues around India Gate with centuries-old Mughal tombs, colorful bazaars, contemporary museums, and leafy diplomatic gardens.',
    significance: 'Designed as the centerpiece of Lutyens’ Delhi, the 42-meter India Gate arch honors Indian soldiers while symbolizing the nation’s modern civic heart.',
    attractions: ['Kartavya Path', 'Humayun’s Tomb', 'Qutub Minar', 'Lodhi Garden'],
    bestTime: 'October to March',
    localFood: ['Chole Bhature', 'Chandni Chowk Chaat', 'Butter Chicken'],
    facts: [
      'India Gate stands 42 meters tall in pale yellow and red sandstone crafted from Bharatpur.',
      'Delhi is home to three UNESCO World Heritage Sites: Red Fort, Humayun’s Tomb, and Qutub Minar.',
      'Evening floodlighting turns the surrounding lawns into a lively picnic promenade.'
    ],
    mapsQuery: 'India Gate, New Delhi, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/India_Gate_on_an_evening.jpg/1280px-India_Gate_on_an_evening.jpg',
    imageAlt: 'India Gate monument warmly illuminated at dusk in the heart of New Delhi'
  },

  // South India
  {
    id: 'munnar',
    name: 'Munnar',
    city: 'Munnar',
    state: 'Kerala',
    region: 'South India',
    category: 'Hill Stations',
    categories: ['Hill Stations', 'Wildlife & Nature'],
    shortDescription: 'Rolling carpets of emerald tea gardens tucked into the mist-wrapped Western Ghats.',
    description: 'Sitting around 1,600 meters where three mountain streams meet, Munnar offers endless sculpted tea slopes, cool mountain breezes, spice estates, and rare wildlife parks.',
    significance: 'Munnar’s high-altitude tea estates date back to the late 19th century and sustain one of South India’s best-known agricultural landscapes.',
    attractions: ['Eravikulam National Park', 'Mattupetty Dam', 'Tea Museum', 'Top Station'],
    bestTime: 'September to March',
    localFood: ['Appam & Stew', 'Puttu & Kadala Curry', 'Fresh Nilgiri Tea'],
    facts: [
      'Eravikulam National Park protects the endangered Nilgiri tahr mountain goat.',
      'Once every 12 years, surrounding hills turn violet-blue with blooming Neelakurinji flowers.',
      'Anamudi peak near Munnar is the highest summit in peninsular India at 2,695 meters.'
    ],
    mapsQuery: 'Munnar, Kerala, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Munnar_Overview.jpg/1280px-Munnar_Overview.jpg',
    imageAlt: 'Lush green terraced tea plantations rolling across the misty hills of Munnar, Kerala'
  },
  {
    id: 'alleppey',
    name: 'Alleppey Backwaters',
    city: 'Alappuzha',
    state: 'Kerala',
    region: 'South India',
    category: 'Lakes & Waterfalls',
    categories: ['Lakes & Waterfalls', 'Beaches', 'Cultural Destinations'],
    shortDescription: 'Peaceful palm-shaded lagoons navigated aboard traditional thatched kettuvallam houseboats.',
    description: 'Known as the "Venice of the East", Alappuzha unfolds across a vast web of tranquil canals, emerald paddy fields sitting below sea level, and coastal villages.',
    significance: 'Converted rice barges (kettuvallams), once used to haul grain and spices, now preserve Kerala’s slow riverine heritage.',
    attractions: ['Vembanad Lake', 'Marari Beach', 'Kuttanad Paddy Fields', 'Alappuzha Lighthouse'],
    bestTime: 'October to February',
    localFood: ['Karimeen Pollichathu', 'Kerala Sadya', 'Malabar Parotta'],
    facts: [
      'Traditional kettuvallams are lashed together using coir ropes with zero iron nails.',
      'Kuttanad is one of the few places in the world where farming takes place below sea level.',
      'Alappuzha hosts the exhilarating Nehru Trophy Snake Boat Race each August.'
    ],
    mapsQuery: 'Alappuzha Backwaters, Kerala, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Alappuzha_Boat_Beauty_W.jpg/1280px-Alappuzha_Boat_Beauty_W.jpg',
    imageAlt: 'Traditional thatched houseboat gliding peacefully along palm-lined Alleppey backwaters in Kerala'
  },
  {
    id: 'ooty',
    name: 'Ooty',
    city: 'Udhagamandalam',
    state: 'Tamil Nadu',
    region: 'South India',
    category: 'Hill Stations',
    categories: ['Hill Stations', 'Lakes & Waterfalls', 'Wildlife & Nature'],
    shortDescription: 'A classic Nilgiri retreat with botanical gardens, serene lake boating, and mountain rails.',
    description: 'Nestled amid the Blue Mountains of Tamil Nadu, Ooty welcomes visitors with cool eucalyptus air, sprawling rose gardens, colonial bungalows, and scenic overlooks.',
    significance: 'Ooty is home to the Nilgiri Mountain Railway, an engineering marvel completed in 1908 that climbs steep switchbacks using a rare rack-and-pinion track.',
    attractions: ['Ooty Lake', 'Government Botanical Garden', 'Doddabetta Peak', 'Pykara Falls'],
    bestTime: 'October to June',
    localFood: ['Homemade Ooty Chocolate', 'Filter Coffee', 'Varkey Pastry'],
    facts: [
      'The Botanical Garden spans 55 acres and houses a 20-million-year-old fossilized tree trunk.',
      'Doddabetta Peak is the highest point in the Nilgiris at 2,637 meters.',
      'Artisan tea factories around Ooty offer tastings of aromatic white and green Nilgiri teas.'
    ],
    mapsQuery: 'Ooty, Tamil Nadu, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Ooty_lake.jpg/1280px-Ooty_lake.jpg',
    imageAlt: 'Calm blue waters of Ooty Lake ringed by forested Nilgiri hillsides in Tamil Nadu'
  },
  {
    id: 'kodaikanal',
    name: 'Kodaikanal',
    city: 'Kodaikanal',
    state: 'Tamil Nadu',
    region: 'South India',
    category: 'Hill Stations',
    categories: ['Hill Stations', 'Lakes & Waterfalls'],
    shortDescription: 'Mist-draped Palani Hills hideaway celebrated for its star-shaped lake and dramatic cliff walks.',
    description: 'Often called the "Princess of Hill Stations", Kodaikanal blends pine forests, drifting cloud valleys, granite Pillar Rocks, and quiet lakeside cycling loops.',
    significance: 'Created in the mid-1800s amidst shola forest ecosystems, Kodaikanal remains one of South India’s most peaceful highland escapes.',
    attractions: ['Kodaikanal Lake', 'Coaker’s Walk', 'Pillar Rocks', 'Silver Cascade Falls'],
    bestTime: 'October to May',
    localFood: ['Plum Cake', 'Spiced Sweet Corn', 'South Indian Dosas'],
    facts: [
      'Kodaikanal Lake is a 60-acre man-made star-shaped lake encircled by a 5 km walking path.',
      'Pillar Rocks tower vertically about 122 meters above drifting valley mist.',
      'The town is known for its botanical nursery and eucalyptus oil distillation.'
    ],
    mapsQuery: 'Kodaikanal, Tamil Nadu, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Boating_in_Kodaikanal_Lake_with_Mist.jpg/1280px-Boating_in_Kodaikanal_Lake_with_Mist.jpg',
    imageAlt: 'Rowboats gliding gently across misty Kodaikanal Lake ringed by pine hills'
  },
  {
    id: 'mysore-palace',
    name: 'Mysore Palace',
    city: 'Mysuru',
    state: 'Karnataka',
    region: 'South India',
    category: 'Historical Places',
    categories: ['Historical Places', 'Cultural Destinations'],
    shortDescription: 'Dazzling Indo-Saracenic royal palace crowned by gilded domes, arches, and evening lights.',
    description: 'The official residence of the Wadiyar dynasty, Mysore Palace overwhelms with stained-glass pavilions, carved rosewood doors, kaleidoscopic durbar halls, and manicured gardens.',
    significance: 'Completed in 1912, the palace is the centerpiece of Mysuru’s grand Dasara festival celebrated across South India for over four centuries.',
    attractions: ['Chamundi Hill', 'Brindavan Gardens', 'St. Philomena’s Cathedral', 'Devaraja Market'],
    bestTime: 'October to March',
    localFood: ['Mysore Pak', 'Mysore Masala Dosa', 'Filter Coffee'],
    facts: [
      'Nearly 100,000 bulbs illuminate the entire palace exterior on Sunday evenings and public holidays.',
      'The city is famed worldwide for Mysore silk sarees and aromatic sandalwood crafts.',
      'Its architecture harmonizes Hindu, Mughal, Rajput, and Gothic design motifs.'
    ],
    mapsQuery: 'Mysore Palace, Mysuru, Karnataka, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Mysore_Palace_Morning.jpg/1280px-Mysore_Palace_Morning.jpg',
    imageAlt: 'Grand Indo-Saracenic facade and sweeping gardens of Mysore Palace in morning light'
  },
  {
    id: 'hampi',
    name: 'Hampi',
    city: 'Hampi',
    state: 'Karnataka',
    region: 'South India',
    category: 'Historical Places',
    categories: ['Historical Places', 'Cultural Destinations'],
    shortDescription: 'Surreal boulder-strewn river valley holding the majestic carved ruins of Vijayanagara.',
    description: 'Set beside the winding Tungabhadra River, Hampi reveals over 500 monumental temples, colonnaded bazaars, royal baths, and carved stone chariots rising out of golden granite hills.',
    significance: 'A UNESCO World Heritage Site, Hampi served as the opulent capital of the Vijayanagara Empire from the 14th to 16th centuries.',
    attractions: ['Virupaksha Temple', 'Vittala Temple Stone Chariot', 'Lotus Mahal', 'Matanga Hill'],
    bestTime: 'October to February',
    localFood: ['Bisi Bele Bath', 'Ragi Mudde', 'Fresh Coconut Water'],
    facts: [
      'The iconic Vittala Temple features musical pillars that resonate with soft tones when gently tapped.',
      'Coracle round reed boats still ferry travelers across the Tungabhadra River.',
      'Sunrise from Matanga Hill reveals golden light spilling over hundreds of granite ruins.'
    ],
    mapsQuery: 'Hampi, Karnataka, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg/1280px-Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg',
    imageAlt: 'Towering stone gopuram of Virupaksha Temple surrounded by rocky terrain in Hampi'
  },
  {
    id: 'coorg',
    name: 'Coorg',
    city: 'Madikeri',
    state: 'Karnataka',
    region: 'South India',
    category: 'Hill Stations',
    categories: ['Hill Stations', 'Wildlife & Nature', 'Lakes & Waterfalls'],
    shortDescription: 'Misty highland coffee country scented with cardamom, pepper vines, and rain-washed valleys.',
    description: 'Locally known as Kodagu, Coorg rolls across green ridges punctuated by coffee estates, cascading monsoon waterfalls, golden monasteries, and panoramic peaks.',
    significance: 'Homeland of the distinct Kodava heritage and one of India’s premier Arabica and Robusta coffee regions.',
    attractions: ['Abbey Falls', 'Raja’s Seat', 'Dubare Elephant Camp', 'Tadiandamol Peak'],
    bestTime: 'October to March',
    localFood: ['Kadambuttu Rice Dumplings', 'Pandi Curry', 'Fresh Filter Coffee'],
    facts: [
      'Coorg produces a substantial share of India’s shade-grown coffee alongside black pepper and honey.',
      'Its Namdroling Monastery in Bylakuppe is one of the largest Tibetan settlements in South India.',
      'Tadiandamol is Kodagu’s highest summit and a rewarding day trek.'
    ],
    mapsQuery: 'Madikeri, Coorg, Karnataka, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Tadiandamol_Valley%2C_Western_Ghats.jpg/1280px-Tadiandamol_Valley%2C_Western_Ghats.jpg',
    imageAlt: 'Green rolling slopes and misty mountain valleys of Tadiandamol in Coorg, Karnataka'
  },
  {
    id: 'rameswaram',
    name: 'Rameswaram',
    city: 'Rameswaram',
    state: 'Tamil Nadu',
    region: 'South India',
    category: 'Religious Places',
    categories: ['Religious Places', 'Beaches', 'Historical Places'],
    shortDescription: 'Sacred island town joined to the mainland by a soaring sea bridge and shimmering turquoise coves.',
    description: 'Positioned at the edge of Pamban Island, Rameswaram pairs the immense pillared halls of Ramanathaswamy Temple with wind-swept sands at Dhanushkodi.',
    significance: 'One of the four sacred Char Dham pilgrimage destinations in India, deeply connected to the Ramayana epic and southern Dravidian temple artistry.',
    attractions: ['Ramanathaswamy Temple', 'Pamban Bridge', 'Dhanushkodi Ghost Town', 'APJ Abdul Kalam Memorial'],
    bestTime: 'October to April',
    localFood: ['Idiyappam', 'Chettinad Vegetable Curry', 'Kumbakonam Coffee'],
    facts: [
      'Ramanathaswamy Temple features the longest pillared corridor of any temple in India.',
      'The historic Pamban sea bridge crosses sparkling turquoise straits between Mandapam and the island.',
      'Rameswaram is the birthplace of celebrated scientist and former President Dr. A.P.J. Abdul Kalam.'
    ],
    mapsQuery: 'Rameswaram, Tamil Nadu, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Pamban_Bridge_Train_Passing.jpg/1280px-Pamban_Bridge_Train_Passing.jpg',
    imageAlt: 'Train crossing the iconic Pamban sea bridge toward Rameswaram island over turquoise waters'
  },
  {
    id: 'hyderabad-charminar',
    name: 'Charminar & Golconda Fort',
    city: 'Hyderabad',
    state: 'Telangana',
    region: 'South India',
    category: 'Historical Places',
    categories: ['Historical Places', 'Cultural Destinations'],
    shortDescription: 'Historic Deccan pearl city defined by acoustic hilltop citadels, arches, and aromatic biryanis.',
    description: 'Hyderabad pairs the soaring medieval ramparts of Golconda Fort with the bustling spice lanes, pearl markets, and royal heritage surrounding Charminar.',
    significance: 'Once the seat of the Qutb Shahi and Asaf Jahi dynasties, Hyderabad blends Persian, Deccan, and Telugu traditions in architecture, language, and cuisine.',
    attractions: ['Golconda Fort', 'Charminar', 'Salar Jung Museum', 'Chowmahalla Palace'],
    bestTime: 'October to February',
    localFood: ['Hyderabadi Biryani', 'Haleem', 'Irani Chai & Osmania Biscuits'],
    facts: [
      'A hand clap inside Golconda Fort’s entrance arch echoes clearly all the way to the summit pavilion.',
      'The region historically supplied many of the world’s most famous diamonds, including the Koh-i-Noor.',
      'Charminar’s four minarets face the four cardinal directions above the old city bazaar.'
    ],
    mapsQuery: 'Golconda Fort, Hyderabad, Telangana, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Golconda_Fort_005.jpg/1280px-Golconda_Fort_005.jpg',
    imageAlt: 'Sprawling granite battlements and arched gateways of Golconda Fort in Hyderabad'
  },
  {
    id: 'tirupati',
    name: 'Tirupati Balaji Temple',
    city: 'Tirupati',
    state: 'Andhra Pradesh',
    region: 'South India',
    category: 'Religious Places',
    categories: ['Religious Places', 'Cultural Destinations'],
    shortDescription: 'Venerable hilltop sanctuary nestled across the seven green peaks of Tirumala.',
    description: 'Rising above forested Seshachalam hills, the Sri Venkateswara Swamy Temple radiates intricate Dravidian sculpture, fragrant jasmine garlands, and vibrant devotional energy.',
    significance: 'Regarded as one of the most visited sacred sites on earth, Tirumala’s temple history spans over a millennium of Chola, Pallava, and Vijayanagara patronage.',
    attractions: ['Sri Venkateswara Temple', 'Silathoranam Natural Arch', 'Akasa Ganga', 'Chandragiri Fort'],
    bestTime: 'September to February',
    localFood: ['Tirupati Laddu', 'Pulihora Tamarind Rice', 'Pesarattu Dosa'],
    facts: [
      'Tirupati Laddu holds a Geographical Indication (GI) tag protecting its traditional recipe.',
      'Silathoranam near the shrine is a rare natural rock arch formed millions of years ago.',
      'Devotees ascend scenic wooded ghat roads or stone stairways passing through seven hills.'
    ],
    mapsQuery: 'Sri Venkateswara Temple, Tirumala, Tirupati, Andhra Pradesh, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Tirumala_090615.jpg/1280px-Tirumala_090615.jpg',
    imageAlt: 'Gilded dome and ornate Dravidian towers of Tirumala Venkateswara Temple amidst green hills'
  },
  {
    id: 'puducherry',
    name: 'Puducherry & Auroville',
    city: 'Puducherry',
    state: 'Puducherry',
    region: 'South India',
    category: 'Beaches',
    categories: ['Beaches', 'Cultural Destinations', 'Historical Places'],
    shortDescription: 'Sunlit coastal enclave uniting mustard-yellow French lanes, sea breezes, and calm Auroville.',
    description: 'Puducherry mixes tree-lined seaside promenades and bougainvillea-draped colonial cafés with nearby Auroville, an experimental township centered around the golden Matrimandir.',
    significance: 'Shaped by historic French and Tamil influences, Puducherry offers a uniquely serene architectural and culinary blend along the Coromandel Coast.',
    attractions: ['Matrimandir', 'Promenade Beach', 'White Town', 'Paradise Beach'],
    bestTime: 'October to March',
    localFood: ['Artisan Croissants', 'Creole Seafood Curry', 'South Indian Filter Coffee'],
    facts: [
      'Rock Beach promenade becomes pedestrian-only every evening for breezy coastal strolls.',
      'The golden-plated geodesic sphere of Matrimandir serves as a quiet meditation center.',
      'Renting a bicycle is the classic way to wander White Town’s pastel streets.'
    ],
    mapsQuery: 'Auroville and Promenade Beach, Puducherry, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/The_Matrimandir_in_Auroville%2C_Tamil_Nadu%2C_India.jpg/1280px-The_Matrimandir_in_Auroville%2C_Tamil_Nadu%2C_India.jpg',
    imageAlt: 'Golden spherical Matrimandir monument surrounded by green gardens near Puducherry'
  },

  // East India
  {
    id: 'darjeeling',
    name: 'Darjeeling',
    city: 'Darjeeling',
    state: 'West Bengal',
    region: 'East India',
    category: 'Hill Stations',
    categories: ['Hill Stations', 'Mountains', 'Cultural Destinations'],
    shortDescription: 'Famed tea-estate hill town looking up at the snow wall of Kangchenjunga.',
    description: 'Perched at 2,042 meters in the Eastern Himalayas, Darjeeling charms travelers with crisp mornings over terraced tea gardens, Himalayan monasteries, and the whistling Toy Train.',
    significance: 'Its world-renowned single-estate teas carry GI protection, while the Darjeeling Himalayan Railway is a UNESCO World Heritage engineering treasure.',
    attractions: ['Tiger Hill', 'Batasia Loop', 'Happy Valley Tea Estate', 'Peace Pagoda'],
    bestTime: 'March to May & Oct to Dec',
    localFood: ['First-Flush Darjeeling Tea', 'Thukpa Noodle Soup', 'Steamed Momos'],
    facts: [
      'On clear mornings, sunrise from Tiger Hill paints Mount Kangchenjunga in vivid crimson and gold.',
      'Happy Valley Tea Estate is one of the oldest and highest operating tea gardens in Darjeeling.',
      'The steam Toy Train loops 360 degrees at Batasia Loop to ease its mountain climb.'
    ],
    mapsQuery: 'Darjeeling, West Bengal, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/aa/Happy_Valley_Tea_Estate%2C_Darjeeling.jpg',
    imageAlt: 'Sweeping green rows of tea bushes across Happy Valley Tea Estate in Darjeeling'
  },
  {
    id: 'sundarbans',
    name: 'Sundarbans',
    city: 'Canning / Gosaba',
    state: 'West Bengal',
    region: 'East India',
    category: 'Wildlife & Nature',
    categories: ['Wildlife & Nature'],
    shortDescription: 'Labyrinth of misty tidal creeks and mangrove islands shielding the elusive Bengal tiger.',
    description: 'Where the Ganges, Brahmaputra, and Meghna rivers meet the Bay of Bengal, the Sundarbans unfold as a surreal amphibious forest explored peacefully by river boat.',
    significance: 'A UNESCO World Heritage Site and the largest contiguous mangrove forest on Earth, sheltering estuarine crocodiles, spotted deer, dolphins, and migratory birds.',
    attractions: ['Sajnekhali Watchtower', 'Sudhanyakhali Creek', 'Dobanki Canopy Walk', 'Netidhopani'],
    bestTime: 'October to March',
    localFood: ['Wild Mangrove Honey', 'Freshwater Fish Curry', 'Steamed Rice & Dal'],
    facts: [
      'The name Sundarbans likely comes from the Sundari mangrove tree found abundantly here.',
      'Its vast root systems serve as a vital natural shield buffering coastal communities from cyclones.',
      'Local honey collectors venture into creeks seasonally under forest department permits.'
    ],
    mapsQuery: 'Sundarbans National Park, West Bengal, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Save_the_sundarbans_20.jpg/1280px-Save_the_sundarbans_20.jpg',
    imageAlt: 'Winding green mangrove waterways of the Sundarbans delta in West Bengal'
  },
  {
    id: 'konark-sun-temple',
    name: 'Konark Sun Temple',
    city: 'Konark',
    state: 'Odisha',
    region: 'East India',
    category: 'Historical Places',
    categories: ['Historical Places', 'Religious Places', 'Cultural Destinations'],
    shortDescription: 'Monumental 13th-century stone chariot carved with sundial wheels near the Bay of Bengal.',
    description: 'Conceived as the colossal celestial chariot of Sun God Surya drawn by seven spirited horses, Konark’s golden-brown sandstone reliefs remain marvels of Indian sculpture.',
    significance: 'Built by King Narasimhadeva I around 1250 CE, this UNESCO World Heritage monument stands among the highest achievements of Kalinga temple architecture.',
    attractions: ['Chandrabhaga Beach', 'ASI Archaeological Museum', 'Konark Dance Festival', 'Marine Drive'],
    bestTime: 'October to February',
    localFood: ['Odia Dalma', 'Chhena Poda', 'Khaja'],
    facts: [
      'Each of the 24 intricately carved chariot wheels doubles as a remarkably accurate sundial.',
      'Twelve pairs of wheels symbolize either the twelve months or twenty-four hours of a day.',
      'December’s annual Konark Dance Festival brings classical Odissi performances to the temple backdrop.'
    ],
    mapsQuery: 'Konark Sun Temple, Odisha, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Konarka_Temple.jpg/1280px-Konarka_Temple.jpg',
    imageAlt: 'Carved sandstone facade and monumental chariot platform of Konark Sun Temple in Odisha'
  },
  {
    id: 'puri',
    name: 'Puri',
    city: 'Puri',
    state: 'Odisha',
    region: 'East India',
    category: 'Religious Places',
    categories: ['Religious Places', 'Beaches', 'Cultural Destinations'],
    shortDescription: 'Vibrant seaside temple city celebrated for its soaring spire, golden shore, and Rath Yatra.',
    description: 'Stretching along the sunlit Bay of Bengal, Puri combines ancient coastal devotion at the Jagannath Temple with relaxed morning beaches, sand art, and nearby craft villages.',
    significance: 'As the eastern anchor of India’s Char Dham pilgrimage circuit, Puri draws millions annually for the monumental Chariot Festival (Rath Yatra).',
    attractions: ['Jagannath Temple', 'Golden Beach', 'Raghurajpur Heritage Village', 'Narendra Tank'],
    bestTime: 'October to February',
    localFood: ['Mahaprasad', 'Rasagola', 'Chhena Jhili'],
    facts: [
      'The temple’s sacred flag atop the towering dome is changed daily by climbing the steep spire.',
      'Puri’s Golden Beach earned prestigious Blue Flag eco-certification for cleanliness.',
      'Nearby Raghurajpur village is famous for intricate hand-painted Pattachitra palm-leaf art.'
    ],
    mapsQuery: 'Jagannath Temple, Puri, Odisha, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Shri_Jagannath_temple.jpg/1280px-Shri_Jagannath_temple.jpg',
    imageAlt: 'Towering conical spires and fluttering sacred banner of Jagannath Temple in Puri, Odisha'
  },
  {
    id: 'bodh-gaya',
    name: 'Bodh Gaya',
    city: 'Bodh Gaya',
    state: 'Bihar',
    region: 'East India',
    category: 'Religious Places',
    categories: ['Religious Places', 'Historical Places', 'Cultural Destinations'],
    shortDescription: 'Peaceful pilgrimage sanctuary where Prince Siddhartha attained enlightenment under the Bodhi Tree.',
    description: 'Quiet chanting, spinning prayer wheels, and international Buddhist monasteries surround the sculpted spire of the Mahabodhi Temple and its sacred descendant Bodhi Tree.',
    significance: 'One of the four holiest sites in Buddhism and a UNESCO World Heritage Site, attracting scholars and meditators from across Asia and the globe.',
    attractions: ['Mahabodhi Temple', 'Sacred Bodhi Tree', 'Great Buddha Statue', 'Thai & Japanese Monasteries'],
    bestTime: 'October to March',
    localFood: ['Litti Chokha', 'Khaja Pastry', 'Tilkut Sesame Sweet'],
    facts: [
      'Emperor Ashoka built the earliest shrine here in the 3rd century BCE.',
      'The towering Great Buddha Statue rises 25 meters in peaceful meditation pose.',
      'More than a dozen nations maintain architecturally distinct temples within walking distance.'
    ],
    mapsQuery: 'Mahabodhi Temple, Bodh Gaya, Bihar, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Votive_Stupas_-_Mahabodhi_Temple_Complex_-_Bodh_Gaya_%2813%29.jpg/1280px-Votive_Stupas_-_Mahabodhi_Temple_Complex_-_Bodh_Gaya_%2813%29.jpg',
    imageAlt: 'Ancient stone votive stupas framing the tranquil Mahabodhi Temple complex in Bodh Gaya'
  },
  {
    id: 'chilika-lake',
    name: 'Chilika Lake',
    city: 'Barkul / Satapada',
    state: 'Odisha',
    region: 'East India',
    category: 'Lakes & Waterfalls',
    categories: ['Lakes & Waterfalls', 'Wildlife & Nature'],
    shortDescription: 'Asia’s largest brackish water lagoon dotted with islands, dolphins, and winter migratory birds.',
    description: 'Sprawling across Odisha’s coast where river waters mingle with the Bay of Bengal, Chilika shimmers with quiet sunrise boat cruises and vibrant wetland biodiversity.',
    significance: 'Designated as India’s first Ramsar Wetland of International Importance, Chilika is a vital refuge for Irrawaddy dolphins and over a million wintering birds.',
    attractions: ['Nalaban Bird Sanctuary', 'Satapada Dolphin Point', 'Kalijai Island', 'Rambha Bay'],
    bestTime: 'November to February',
    localFood: ['Odia Khichdi', 'Kanika Sweet Rice', 'Coastal Crab Curry'],
    facts: [
      'Spanning over 1,100 sq km in monsoon, Chilika is the world’s second-largest coastal lagoon.',
      'Pink flamingos, pelicans, and ospreys arrive from Siberia and Central Asia each winter.',
      'Visitors can watch the sunset strip where the calm lagoon meets the ocean waves.'
    ],
    mapsQuery: 'Chilika Lake, Odisha, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/9/94/Birds_eyeview_of_Chilika_Lake.jpg',
    imageAlt: 'Expansive scenic waters and green islands of Chilika Lake lagoon in Odisha'
  },
  {
    id: 'radhanagar-beach',
    name: 'Radhanagar Beach',
    city: 'Swaraj Dweep (Havelock)',
    state: 'Andaman & Nicobar Islands',
    region: 'East India',
    category: 'Beaches',
    categories: ['Beaches', 'Wildlife & Nature'],
    shortDescription: 'Powder-white crescent shoreline embraced by turquoise Andaman waves and dense tropical canopy.',
    description: 'Reaching across the western coast of Swaraj Dweep, Radhanagar Beach offers gentle swimming waters, barefoot walks at sunset, and pristine jungle backdrops free of heavy crowding.',
    significance: 'Repeatedly ranked among Asia’s finest beaches, it exemplifies the protected marine and island ecosystems of the Andaman archipelago.',
    attractions: ['Elephant Beach', 'Kalapathar Beach', 'Coral Reef Snorkeling', 'Cellular Jail (Port Blair)'],
    bestTime: 'November to April',
    localFood: ['Grilled Island Fish', 'Coconut Prawn Curry', 'Tropical Mango Juice'],
    facts: [
      'Havelock Island was officially renamed Swaraj Dweep in 2018.',
      'Its turquoise waters remain warm year-round and showcase vibrant coral reefs nearby.',
      'Strict environmental rules keep the shoreline clean, plastic-free, and wonderfully natural.'
    ],
    mapsQuery: 'Radhanagar Beach, Havelock Island, Andaman and Nicobar Islands, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Havelock%2C_Andaman_%26_Nicobar_Islands.JPG/1280px-Havelock%2C_Andaman_%26_Nicobar_Islands.JPG',
    imageAlt: 'Clear turquoise water lapping white sands and lush jungle coast of Havelock Island, Andaman'
  },

  // West India
  {
    id: 'goa-beaches',
    name: 'Goa Beaches',
    city: 'Palolem & North Goa',
    state: 'Goa',
    region: 'West India',
    category: 'Beaches',
    categories: ['Beaches', 'Cultural Destinations'],
    shortDescription: 'Sun-drenched Arabian Sea coves backed by swaying palms, cliff trails, and bright spice cafés.',
    description: 'From crescent-shaped Palolem in tranquil South Goa to lively northern shores near Baga and Anjuna, Goa’s 100 km coastline offers relaxation, coastal sports, and seafood feasts.',
    significance: 'Four centuries of Konkan and Portuguese cultural interplay shaped Goa’s distinct whitewashed churches, music, laid-back hospitality, and architecture.',
    attractions: ['Palolem Beach', 'Basilica of Bom Jesus', 'Fontainhas Latin Quarter', 'Dudhsagar Falls'],
    bestTime: 'November to February',
    localFood: ['Goan Fish Curry', 'Bebinca Layered Dessert', 'Xacuti'],
    facts: [
      'Old Goa’s Basilica of Bom Jesus is a UNESCO World Heritage Site built in the early 1600s.',
      'South Goa beaches tend to be quieter and ideal for slow sunsets and kayaking.',
      'Monsoon transforms Goa’s forested hinterland and spice plantations into deep emerald green.'
    ],
    mapsQuery: 'Palolem Beach, Goa, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Palolem_Beach%2C_South_Goa.jpg/1280px-Palolem_Beach%2C_South_Goa.jpg',
    imageAlt: 'Curving golden sands lined by coconut palms along calm Palolem Beach in South Goa'
  },
  {
    id: 'udaipur',
    name: 'Udaipur',
    city: 'Udaipur',
    state: 'Rajasthan',
    region: 'West India',
    category: 'Lakes & Waterfalls',
    categories: ['Lakes & Waterfalls', 'Historical Places', 'Cultural Destinations'],
    shortDescription: 'The romantic City of Lakes shimmering with marble palaces, boat sunsets, and Aravalli hills.',
    description: 'Cradled around Lake Pichola and Fateh Sagar, Udaipur enchants with reflection-filled horizons, mirror-work royal courtyards, rooftop views, and narrow artisan alleys.',
    significance: 'Founded in 1559 as the capital of the historic Mewar kingdom, Udaipur stands celebrated for Rajput architecture and resilience.',
    attractions: ['City Palace', 'Lake Pichola', 'Jag Mandir', 'Saheliyon-ki-Bari'],
    bestTime: 'September to March',
    localFood: ['Dal Baati Churma', 'Mirchi Vada', 'Mawa Kachori'],
    facts: [
      'The marble Lake Palace appears to float effortlessly right in the center of Lake Pichola.',
      'Udaipur’s City Palace is the largest palace complex in Rajasthan, spanning 11 connected palaces.',
      'Evening folk dances at Bagore Ki Haveli celebrate traditional Rajasthani puppetry and music.'
    ],
    mapsQuery: 'Lake Pichola, Udaipur, Rajasthan, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Udaipur_Lake_Palace.jpg/1280px-Udaipur_Lake_Palace.jpg',
    imageAlt: 'White marble Lake Palace gleaming across the calm waters of Lake Pichola in Udaipur'
  },
  {
    id: 'jaisalmer',
    name: 'Jaisalmer',
    city: 'Jaisalmer',
    state: 'Rajasthan',
    region: 'West India',
    category: 'Historical Places',
    categories: ['Historical Places', 'Cultural Destinations'],
    shortDescription: 'The Golden City rising out of Thar dunes with a living sandstone fort and sculpted havelis.',
    description: 'Carved from honey-yellow Jurassic sandstone, Jaisalmer glows warmly at sunset as travelers wander narrow medieval lanes, ornate merchant mansions, and sweeping desert dunes.',
    significance: 'Built in 1156 CE by Rawal Jaisal, Jaisalmer thrived along historic camel caravan trade routes linking India, Persia, and Arabia.',
    attractions: ['Jaisalmer Fort', 'Patwon Ki Haveli', 'Sam Sand Dunes', 'Gadisar Lake'],
    bestTime: 'October to March',
    localFood: ['Ker Sangri', 'Dal Pakwan', 'Ghotua Laddoo'],
    facts: [
      'Jaisalmer Fort is one of the very few "living forts" in the world, with families still residing inside.',
      'Intricate lattice balconies (jharokhas) keep interiors cool despite intense Thar Desert summers.',
      'Desert nights near Sam offer remarkably clear stargazing skies far from city lights.'
    ],
    mapsQuery: 'Jaisalmer Fort, Rajasthan, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Jaisalmer_forteresse.jpg/1280px-Jaisalmer_forteresse.jpg',
    imageAlt: 'Honey-gold ramparts and bastions of Jaisalmer Fort rising above the Thar Desert city'
  },
  {
    id: 'rann-of-kutch',
    name: 'Rann of Kutch',
    city: 'Dhordo / Bhuj',
    state: 'Gujarat',
    region: 'West India',
    category: 'Wildlife & Nature',
    categories: ['Wildlife & Nature', 'Cultural Destinations'],
    shortDescription: 'Surreal horizon-wide salt marsh transforming into a dazzling silver desert each winter.',
    description: 'Seasonal waters recede after monsoon to unveil crisp hexagonal salt crystals stretching endlessly toward the sky, celebrated through moonlit folk festivals and artisanal villages.',
    significance: 'One of the largest salt deserts on Earth, Kutch safeguards rich nomadic crafts including Kutchi embroidery, Rogan painting, and Ajrakh block printing.',
    attractions: ['White Rann (Dhordo)', 'Kala Dungar Viewpoint', 'Dholavira UNESCO Site', 'Bhujodi Craft Village'],
    bestTime: 'November to February',
    localFood: ['Kutchi Dabeli', 'Bajra Rotla', 'Gujarati Thali'],
    facts: [
      'Under a full moon, the glistening salt flats look nearly luminous with glowing blue reflections.',
      'Ancient Harappan city ruins at Dholavira lie within the wider Rann region.',
      'Winter’s Rann Utsav brings cultural music, hot-air views, and traditional tent stays to Dhordo.'
    ],
    mapsQuery: 'Great Rann of Kutch, Dhordo, Gujarat, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/A_state_highway_through_the_Rann_of_Kutch.jpg',
    imageAlt: 'Open desert highway slicing straight across the vast white salt flats of the Rann of Kutch'
  },
  {
    id: 'gir-national-park',
    name: 'Gir National Park',
    city: 'Sasan Gir',
    state: 'Gujarat',
    region: 'West India',
    category: 'Wildlife & Nature',
    categories: ['Wildlife & Nature'],
    shortDescription: 'Sun-dappled dry teak forests safeguarding the last wild population of Asiatic lions.',
    description: 'Spread across rugged hills, rocky streams, and golden savannahs in Saurashtra, Gir offers exhilarating dawn jeep safaris through prime big-cat and birding territory.',
    significance: 'Declared a sanctuary in 1965, Gir stands as one of Asia’s most successful wildlife conservation stories, reviving the Asiatic lion population from near extinction.',
    attractions: ['Gir Jungle Trail', 'Kamleshwar Dam', 'Devalia Safari Park', 'Somnath Temple (Nearby)'],
    bestTime: 'December to March',
    localFood: ['Kathiyawadi Undhiyu', 'Thepla', 'Fresh Kesar Mango (Summer)'],
    facts: [
      'Asiatic lions are the only wild lions found outside Africa.',
      'Gir is also home to leopards, sambar deer, striped hyenas, and over 300 bird species.',
      'The sanctuary closes annually during monsoon (mid-June to mid-October) to protect breeding habitats.'
    ],
    mapsQuery: 'Gir National Park, Gujarat, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Asiatic_lion_02.jpg/1280px-Asiatic_lion_02.jpg',
    imageAlt: 'Majestic wild Asiatic lion resting amidst dry forest habitat in Gir National Park, Gujarat'
  },
  {
    id: 'ajanta-caves',
    name: 'Ajanta Caves',
    city: 'Chhatrapati Sambhajinagar',
    state: 'Maharashtra',
    region: 'West India',
    category: 'Historical Places',
    categories: ['Historical Places', 'Religious Places', 'Cultural Destinations'],
    shortDescription: 'Thirty ancient rock-cut Buddhist sanctuaries curving high above a forested canyon bend.',
    description: 'Carved straight into a horseshoe basalt cliff along the Waghora River, the Ajanta Caves house breathtaking prayer halls, sculpted pillars, and vivid centuries-old frescoes.',
    significance: 'Dating between the 2nd century BCE and 6th century CE, this UNESCO World Heritage Site preserves humanity’s earliest surviving masterpieces of Buddhist mural painting.',
    attractions: ['Cave 1 Padmapani Mural', 'Cave 26 Reclining Buddha', 'Ajanta Viewpoint', 'Ellora Caves (Nearby)'],
    bestTime: 'October to March',
    localFood: ['Pithla Bhakri', 'Puran Poli', 'Khandeshi Thali'],
    facts: [
      'Hidden under dense jungle foliage for centuries, the caves were rediscovered in 1819.',
      'Painters used natural pigments made from lapis lazuli, ochre, malachite, and lampblack.',
      'Every hall and column was carved top-down from solid volcanic cliff rock.'
    ],
    mapsQuery: 'Ajanta Caves, Maharashtra, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Ajanta_%2863%29.jpg',
    imageAlt: 'Ancient carved rock-cut entrances of the Ajanta Caves curving along a forested gorge'
  },
  {
    id: 'lonavala',
    name: 'Lonavala',
    city: 'Lonavala',
    state: 'Maharashtra',
    region: 'West India',
    category: 'Hill Stations',
    categories: ['Hill Stations', 'Lakes & Waterfalls', 'Historical Places'],
    shortDescription: 'Emerald Sahyadri hill getaway alive with monsoon mist, ancient rock forts, and caves.',
    description: 'Perched between Mumbai and Pune, Lonavala unveils cloud-wrapped gorges, tumbling waterfalls, quiet dams, and steep Maratha-era trekking ridges every rainy season.',
    significance: 'Ancient Buddhist cave complexes at Karla and Bhaja nearby recall trade corridors linking the Deccan plateau to the Arabian Sea coast.',
    attractions: ['Tiger’s Leap', 'Bhushi Dam', 'Karla & Bhaja Caves', 'Lohagad Fort'],
    bestTime: 'July to September & Oct to Feb',
    localFood: ['Lonavala Chikki', 'Hot Vada Pav', 'Roasted Bhutta Corn'],
    facts: [
      'Lonavala’s crunchy peanut-and-jaggery sweet chikki has been crafted here for over a century.',
      'Karla Caves feature one of India’s largest rock-cut wooden-vaulted chaitya prayer halls.',
      'During peak monsoon, clouds roll directly over Tiger’s Leap cliff viewpoint.'
    ],
    mapsQuery: 'Lonavala, Maharashtra, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Tiger_Valley_Bridge_view_3.jpg/1280px-Tiger_Valley_Bridge_view_3.jpg',
    imageAlt: 'Lush green Sahyadri mountain valley and dramatic cliff bridge views near Lonavala'
  },
  {
    id: 'mumbai-gateway',
    name: 'Gateway of India & Marine Drive',
    city: 'Mumbai',
    state: 'Maharashtra',
    region: 'West India',
    category: 'Cultural Destinations',
    categories: ['Historical Places', 'Beaches', 'Cultural Destinations'],
    shortDescription: 'Vibrant waterfront arc where sea breezes, Art Deco skylines, and historic arches meet.',
    description: 'Mumbai’s iconic shoreline pairs the honey-basalt Gateway of India harbor arch with the sweeping curve of Marine Drive, bustling chowpattis, and glowing twilight skylines.',
    significance: 'From colonial harbor landmark to India’s financial and cinema capital, Mumbai reflects relentless optimism, maritime heritage, and lively cultural diversity.',
    attractions: ['Gateway of India', 'Marine Drive Promenade', 'Chhatrapati Shivaji Terminus', 'Elephanta Caves Ferry'],
    bestTime: 'November to February',
    localFood: ['Vada Pav', 'Pav Bhaji', 'Bhel Puri'],
    facts: [
      'Marine Drive’s curved row of warm street lamps earned the nickname "The Queen’s Necklace".',
      'Ferries depart beside the Gateway of India for the UNESCO-listed Elephanta rock caves.',
      'Mumbai hosts one of the world’s largest collections of Victorian Gothic and Art Deco buildings.'
    ],
    mapsQuery: 'Marine Drive and Gateway of India, Mumbai, Maharashtra, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Mumbai_03-2016_27_skyline_at_Marine_Drive.jpg/1280px-Mumbai_03-2016_27_skyline_at_Marine_Drive.jpg',
    imageAlt: 'Sweeping seafront promenade and evening skyline along Marine Drive in Mumbai'
  },

  // Central India
  {
    id: 'khajuraho',
    name: 'Khajuraho Temples',
    city: 'Khajuraho',
    state: 'Madhya Pradesh',
    region: 'Central India',
    category: 'Historical Places',
    categories: ['Historical Places', 'Religious Places', 'Cultural Destinations'],
    shortDescription: 'Exquisitely sculpted medieval sandstone shrines celebrating artistry, grace, and devotion.',
    description: 'Set against tranquil lawns in Bundelkhand, Khajuraho’s surviving Hindu and Jain temples soar like stylized mountain peaks encrusted with thousands of expressive stone carvings.',
    significance: 'Built by the Chandela dynasty between 950 and 1050 CE, this UNESCO World Heritage ensemble exemplifies Nagara-style temple engineering at its finest.',
    attractions: ['Kandariya Mahadeva Temple', 'Lakshmana Temple', 'Parsvanatha Jain Temple', 'Raneh Falls'],
    bestTime: 'October to March',
    localFood: ['Bundelkhandi Kadhi', 'Poha Jalebi', 'Dal Bafla'],
    facts: [
      'Of roughly 85 original temples built in sandstone, about 25 survive intact today.',
      'Each spire rises from smaller miniature towers, mimicking Himalayan peaks ascending skyward.',
      'The annual Khajuraho Dance Festival celebrates classical Indian dance against illuminated temples.'
    ],
    mapsQuery: 'Khajuraho Group of Monuments, Madhya Pradesh, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/1_Khajuraho.jpg/1280px-1_Khajuraho.jpg',
    imageAlt: 'Soaring carved sandstone spires of the Khajuraho Group of Monuments in Madhya Pradesh'
  },
  {
    id: 'sanchi-stupa',
    name: 'Sanchi Stupa',
    city: 'Sanchi',
    state: 'Madhya Pradesh',
    region: 'Central India',
    category: 'Historical Places',
    categories: ['Historical Places', 'Religious Places'],
    shortDescription: 'Serene hilltop Buddhist dome entered through four narrative-carved stone gateways.',
    description: 'Crowning a peaceful hill outside Bhopal, the Great Stupa at Sanchi radiates quiet symmetry with its hemispherical dome, railed walkway, and exquisitely carved torana gates.',
    significance: 'Commissioned originally by Emperor Ashoka in the 3rd century BCE, Sanchi is a UNESCO World Heritage Site and among the oldest surviving stone structures in India.',
    attractions: ['Great Stupa (Stupa 1)', 'Four Carved Toranas', 'Sanchi Archaeological Museum', 'Udayagiri Caves'],
    bestTime: 'October to March',
    localFood: ['Bhopali Poha', 'Sabudana Khichdi', 'Bhutte Ka Kees'],
    facts: [
      'Early gateways tell stories of the Buddha’s life through symbols like lotus blooms and footprints.',
      'India’s national emblem is adapted from the four-lion capital discovered at Sanchi and Sarnath.',
      'Monasteries and smaller stupas surround the hilltop, creating a meditative walking circuit.'
    ],
    mapsQuery: 'Great Stupa, Sanchi, Madhya Pradesh, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Stupa_1%2C_Sanchi_03.jpg/1280px-Stupa_1%2C_Sanchi_03.jpg',
    imageAlt: 'Monumental stone dome and carved torana gateway of the Great Stupa at Sanchi'
  },
  {
    id: 'kanha-national-park',
    name: 'Kanha National Park',
    city: 'Mandla / Balaghat',
    state: 'Madhya Pradesh',
    region: 'Central India',
    category: 'Wildlife & Nature',
    categories: ['Wildlife & Nature'],
    shortDescription: 'Golden meadows and cathedral sal forests roaming with Bengal tigers and rare barasingha.',
    description: 'Spanning the lush Maikal hills of Satpura, Kanha pairs misty dawn grasslands with dense bamboo thickets, offering one of India’s most rewarding wildlife safari experiences.',
    significance: 'A flagship Project Tiger reserve celebrated globally for bringing the hard-ground swamp deer (barasingha) back from near extinction.',
    attractions: ['Kisli & Mukki Zones', 'Bamni Dadar Sunset Point', 'Kanha Meadows', 'Kanha Museum'],
    bestTime: 'October to June',
    localFood: ['Dal Bafla', 'Chakki Ki Shaak', 'Malpua'],
    facts: [
      'Kanha’s sweeping landscapes famously helped inspire Rudyard Kipling’s classic wildlife imagery.',
      'The barasingha serves as the park’s beloved mascot, Bhoor Singh.',
      'Early morning drives reveal drifting ground fog over golden meadows as deer graze.'
    ],
    mapsQuery: 'Kanha National Park, Madhya Pradesh, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Tiger_Kanha_National_Park.jpg/1280px-Tiger_Kanha_National_Park.jpg',
    imageAlt: 'Wild Bengal tiger striding through dense green forest reserve in Kanha National Park'
  },
  {
    id: 'chitrakote-waterfall',
    name: 'Chitrakote Waterfall',
    city: 'Jagdalpur',
    state: 'Chhattisgarh',
    region: 'Central India',
    category: 'Lakes & Waterfalls',
    categories: ['Lakes & Waterfalls', 'Wildlife & Nature'],
    shortDescription: 'India’s widest horseshoe-shaped waterfall thundering dramatically across the Indravati River.',
    description: 'Plunging nearly 30 meters over lush red-brown cliffs, Chitrakote stretches nearly 300 meters wide during monsoon — filling the air with cool mist and rainbows.',
    significance: 'Nicknamed the "Niagara Falls of India", Chitrakote anchors Bastar’s forested landscape, rich tribal traditions, and artisan metalcraft.',
    attractions: ['Indravati Boat Ride', 'Tirathgarh Falls', 'Kanger Valley National Park', 'Jagdalpur Craft Haats'],
    bestTime: 'July to October & Nov to Feb',
    localFood: ['Chana Samosa', 'Faraa Rice Dumplings', 'Muthia'],
    facts: [
      'In peak monsoon, the falls turn dramatic coffee-brown before clearing to sparkling silver in winter.',
      'Local boatmen navigate calm pools directly beneath the mist spray during drier months.',
      'Nearby Bastar villages specialize in centuries-old Dhokra lost-wax brass casting.'
    ],
    mapsQuery: 'Chitrakote Waterfall, Chhattisgarh, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Chitrakot_waterfalls.JPG/1280px-Chitrakot_waterfalls.JPG',
    imageAlt: 'Wide curved cascade of Chitrakote Waterfall plunging down lush cliffs in Chhattisgarh'
  },
  {
    id: 'pachmarhi',
    name: 'Pachmarhi',
    city: 'Pachmarhi',
    state: 'Madhya Pradesh',
    region: 'Central India',
    category: 'Hill Stations',
    categories: ['Hill Stations', 'Lakes & Waterfalls', 'Wildlife & Nature'],
    shortDescription: 'Quiet Satpura plateau retreat blessed with cool waterfalls, caves, and sandstone vistas.',
    description: 'Known as the "Queen of Satpura", Pachmarhi is Madhya Pradesh’s sole hill station — tucked within a UNESCO Biosphere Reserve of sal forests, canyons, and serene sunset peaks.',
    significance: 'Ancient rock shelters painted thousands of years ago share the hills with legendary caves linked to the Mahabharata.',
    attractions: ['Bee Falls', 'Dhoopgarh Sunset Point', 'Jata Shankar Caves', 'Pandav Caves'],
    bestTime: 'October to June',
    localFood: ['Indori Poha', 'Sabudana Khichdi', 'Hot Chai at Dhoopgarh'],
    facts: [
      'Dhoopgarh at 1,352 meters is the highest peak in the entire Satpura Range.',
      'Monsoon fills dozens of hidden cascades across the leafy biosphere forest.',
      'Strict conservation keeps Pachmarhi peacefully free from dense urban high-rises.'
    ],
    mapsQuery: 'Pachmarhi, Madhya Pradesh, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Pachmarhi_valley_Madhya_Pradesh_INDIA.jpg/1280px-Pachmarhi_valley_Madhya_Pradesh_INDIA.jpg',
    imageAlt: 'Rolling forested hills and quiet green valleys stretching across Pachmarhi in Satpura'
  },

  // Northeast India
  {
    id: 'shillong',
    name: 'Shillong',
    city: 'Shillong',
    state: 'Meghalaya',
    region: 'Northeast India',
    category: 'Hill Stations',
    categories: ['Hill Stations', 'Lakes & Waterfalls', 'Cultural Destinations'],
    shortDescription: 'Pine-scented hill capital alive with tiered waterfalls, misty lakes, and vibrant music cafés.',
    description: 'Wrapped around the East Khasi Hills at 1,500 meters, Shillong pairs rolling green golf links and blue Umiam Lake with warm Khasi hospitality and an energetic indie-rock scene.',
    significance: 'Fondly called the "Scotland of the East", Shillong reflects matrilineal Khasi culture, cherished heritage institutions, and gateway routes into Meghalaya’s canyons.',
    attractions: ['Umiam Lake', 'Elephant Falls', 'Shillong Peak', 'Laitlum Canyons'],
    bestTime: 'September to May',
    localFood: ['Jadoh Rice', 'Dohneiiong', 'Smoked Pork & Bamboo Shoot'],
    facts: [
      'Three-tiered Elephant Falls cascades through mossy ferns just outside the city.',
      'Shillong is widely celebrated as the live-music capital of India.',
      'Nearby Laitlum Canyons open onto sweeping cloud-draped mountain gorges.'
    ],
    mapsQuery: 'Shillong, Meghalaya, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Elephant_Falls_II%2C_Shillong.jpg/1280px-Elephant_Falls_II%2C_Shillong.jpg',
    imageAlt: 'Cascading white waters of Elephant Falls framed by mossy boulders in Shillong, Meghalaya'
  },
  {
    id: 'kaziranga',
    name: 'Kaziranga National Park',
    city: 'Kohora / Bokakhat',
    state: 'Assam',
    region: 'Northeast India',
    category: 'Wildlife & Nature',
    categories: ['Wildlife & Nature'],
    shortDescription: 'Expansive Brahmaputra floodplains protecting the iconic greater one-horned rhinoceros.',
    description: 'Tall elephant grass, lotus wetlands, and sunlit sandbars along the Brahmaputra create dramatic backdrops for jeep and dawn safaris across Assam’s premier wildlife sanctuary.',
    significance: 'A UNESCO World Heritage Site sheltering roughly two-thirds of the world’s remaining greater one-horned rhinoceroses alongside elephants, swamp deer, and tigers.',
    attractions: ['Kohora Central Range', 'Bagori Western Range', 'Kaziranga Orchid Park', 'Tea Estate Walks'],
    bestTime: 'November to April',
    localFood: ['Assamese Thali', 'Masor Tenga Sour Curry', 'Assam Orthodox Tea'],
    facts: [
      'Annual Brahmaputra monsoon floods naturally replenish Kaziranga’s rich fertile grasslands.',
      'The park also supports one of the highest densities of Bengal tigers among protected areas.',
      'Over 450 bird species nest or pass through its quiet wetlands each year.'
    ],
    mapsQuery: 'Kaziranga National Park, Assam, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Beauty_of_Kaziranga_National_Park.jpg/1280px-Beauty_of_Kaziranga_National_Park.jpg',
    imageAlt: 'Tall grasslands and misty wetland landscape inside Kaziranga National Park, Assam'
  },
  {
    id: 'tawang',
    name: 'Tawang',
    city: 'Tawang',
    state: 'Arunachal Pradesh',
    region: 'Northeast India',
    category: 'Mountains',
    categories: ['Mountains', 'Religious Places', 'Cultural Destinations'],
    shortDescription: 'High Himalayan sanctuary crowned by India’s largest monastery, prayer flags, and alpine lakes.',
    description: 'Reached across the snowy 4,170-meter Sela Pass, Tawang unfolds amid soaring valleys, shimmering glacial lakes, cedar forests, and deep Monpa Buddhist serenity.',
    significance: 'Founded in 1680–81, Tawang Monastery is the largest monastery in India and second largest in the world, serving as a vital center of Tibetan Buddhism.',
    attractions: ['Tawang Monastery', 'Sela Pass', 'Madhuri Lake (Sangetsar)', 'Nuranang Falls'],
    bestTime: 'March to October',
    localFood: ['Thukpa', 'Zan Millet Porridge', 'Butter Tea'],
    facts: [
      'Tawang Monastery houses a towering 8-meter gilded statue of the Buddha and ancient manuscripts.',
      'The steep road climbs over Sela Pass, where icy Sela Lake freezes solid in winter.',
      'Indian visitors obtain an Inner Line Permit (ILP) before entering Arunachal Pradesh.'
    ],
    mapsQuery: 'Tawang Monastery, Arunachal Pradesh, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/9/92/TawangMonastery.jpg',
    imageAlt: 'Multi-tiered golden-roofed Tawang Monastery standing against sweeping Himalayan peaks'
  },
  {
    id: 'living-root-bridges',
    name: 'Living Root Bridges',
    city: 'Nongriat (Cherrapunji)',
    state: 'Meghalaya',
    region: 'Northeast India',
    category: 'Wildlife & Nature',
    categories: ['Wildlife & Nature', 'Lakes & Waterfalls', 'Cultural Destinations'],
    shortDescription: 'Hand-woven rubber-fig bridges grown patiently over rushing rainforest streams by Khasi villagers.',
    description: 'A scenic trek down over 3,000 forested stone steps from Tyrna leads to Nongriat’s legendary double-decker living root bridge and turquoise natural swimming pools.',
    significance: 'An extraordinary example of living bio-engineering practiced for centuries by Khasi and Jaintia communities to survive torrential monsoons.',
    attractions: ['Umshiang Double-Decker Bridge', 'Rainbow Falls', 'Blue Lagoon Pool', 'Mawsmai Cave'],
    bestTime: 'October to April',
    localFood: ['Khasi Rice & Lentils', 'Fresh Jackfruit', 'Hot Ginger Tea'],
    facts: [
      'Guided rubber-fig roots take 15 to 30 years to grow strong enough to carry pedestrians.',
      'Unlike timber bridges that rot in heavy rain, living root bridges grow stronger over time.',
      'Some surviving bridges in Meghalaya are estimated to be more than 180 years old.'
    ],
    mapsQuery: 'Double Decker Living Root Bridge, Nongriat, Meghalaya, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Living_root_bridges%2C_Nongriat_village%2C_Meghalaya2.jpg/1280px-Living_root_bridges%2C_Nongriat_village%2C_Meghalaya2.jpg',
    imageAlt: 'Two-tiered living root bridge intricately woven across a rocky rainforest stream in Nongriat, Meghalaya'
  },
  {
    id: 'loktak-lake',
    name: 'Loktak Lake',
    city: 'Moirang',
    state: 'Manipur',
    region: 'Northeast India',
    category: 'Lakes & Waterfalls',
    categories: ['Lakes & Waterfalls', 'Wildlife & Nature'],
    shortDescription: 'Mystical freshwater lake patterned with drifting circular rings of green floating islands.',
    description: 'Gazing out from Sendra Hill reveals Loktak’s shimmering mosaic of organic floating mats called phumdis, quiet fishermen’s canoes, and distant hazy hills.',
    significance: 'Northeast India’s largest freshwater lake supports the world’s only floating national park — Keibul Lamjao, sanctuary of the rare Sangai brow-antlered deer.',
    attractions: ['Sendra Viewpoint', 'Keibul Lamjao National Park', 'INA Memorial (Moirang)', 'Boat Cruise'],
    bestTime: 'October to March',
    localFood: ['Eromba Chutney', 'Singju Salad', 'Black Rice Kheer'],
    facts: [
      'Phumdis are natural heterogeneous masses of vegetation, soil, and organic matter thick enough to walk on.',
      'Fishermen build traditional circular fish traps nestled between floating green rings.',
      'The graceful Sangai deer appears to "dance" while stepping gently across bouncy phumdis.'
    ],
    mapsQuery: 'Loktak Lake, Manipur, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/The_Loktak_Lake.jpg/1280px-The_Loktak_Lake.jpg',
    imageAlt: 'Aerial perspective of Loktak Lake displaying floating green circular phumdis across shimmering water'
  },
  {
    id: 'ziro-valley',
    name: 'Ziro Valley',
    city: 'Ziro',
    state: 'Arunachal Pradesh',
    region: 'Northeast India',
    category: 'Cultural Destinations',
    categories: ['Cultural Destinations', 'Hill Stations', 'Wildlife & Nature'],
    shortDescription: 'Peaceful emerald bowl of terraced rice fields, pine ridges, and warm Apatani traditions.',
    description: 'Elevated around 1,500 meters in Lower Subansiri, Ziro trades rush and noise for golden harvest paddies, bamboo groves, misty morning walks, and a renowned outdoor music festival.',
    significance: 'Home to the Apatani people, celebrated for ingenious sustainable rice-and-fish farming methods practiced without heavy machinery or chemical fertilizers.',
    attractions: ['Hong Apatani Village', 'Tarin Fish Farm', 'Kile Pakho Ridge', 'Talley Valley Wildlife Sanctuary'],
    bestTime: 'March to October',
    localFood: ['Bamboo Shoot Dishes', 'Apong Rice Beer', 'Steamed Leafy Greens'],
    facts: [
      'Apatani farmers cleverly raise fish right inside flooded paddy fields for natural pest control.',
      'September’s Ziro Festival of Music welcomes indie musicians beneath pine-ringed skies.',
      'Spring drapes the valley in bright water reflections while autumn turns paddies glowing gold.'
    ],
    mapsQuery: 'Ziro Valley, Arunachal Pradesh, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/A_cross_section_of_luch_green_valley_of_Ziro.jpg/1280px-A_cross_section_of_luch_green_valley_of_Ziro.jpg',
    imageAlt: 'Lush green paddy fields and pine-forested hills across peaceful Ziro Valley in Arunachal Pradesh'
  },
  {
    id: 'gangtok',
    name: 'Gangtok & Tsomgo Lake',
    city: 'Gangtok',
    state: 'Sikkim',
    region: 'Northeast India',
    category: 'Mountains',
    categories: ['Mountains', 'Lakes & Waterfalls', 'Hill Stations'],
    shortDescription: 'Clean hillside capital linking fluttering prayer flags, monasteries, and glacial Tsomgo Lake.',
    description: 'Hanging along misty Eastern Himalayan ridges, Gangtok balances pedestrian MG Marg strolls with exhilarating day drives up to snow-ringed Tsomgo Lake at 3,753 meters.',
    significance: 'Sikkim stands proudly as India’s first fully organic state, blending Lepcha, Bhutia, and Nepali traditions within pristine alpine ecosystems.',
    attractions: ['Tsomgo (Changu) Lake', 'Rumtek Monastery', 'Nathula Pass', 'MG Marg'],
    bestTime: 'March to May & Oct to Dec',
    localFood: ['Thukpa', 'Sel Roti', 'Sikkimese Momos'],
    facts: [
      'Tsomgo Lake remains frozen solid through peak winter and blooms with rhododendrons in late spring.',
      'Sikkim strictly banned single-use plastic bottles across many tourist regions.',
      'From Gangtok, the Tashi Viewpoint unveils crisp sunrise silhouettes of Kangchenjunga.'
    ],
    mapsQuery: 'Tsomgo Lake, Gangtok, Sikkim, India',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Tsongmo_Lake_or_Changu_Lake_-_East_Sikkim.jpg/1280px-Tsongmo_Lake_or_Changu_Lake_-_East_Sikkim.jpg',
    imageAlt: 'Mirror-calm alpine waters of Tsomgo Lake surrounded by rugged snowy hills near Gangtok, Sikkim'
  }
];

// States and UTs list
const STATES_AND_UTS = [
  // States
  { name: 'Andhra Pradesh', type: 'state', region: 'South India' },
  { name: 'Arunachal Pradesh', type: 'state', region: 'Northeast India' },
  { name: 'Assam', type: 'state', region: 'Northeast India' },
  { name: 'Bihar', type: 'state', region: 'East India' },
  { name: 'Chhattisgarh', type: 'state', region: 'Central India' },
  { name: 'Goa', type: 'state', region: 'West India' },
  { name: 'Gujarat', type: 'state', region: 'West India' },
  { name: 'Haryana', type: 'state', region: 'North India' },
  { name: 'Himachal Pradesh', type: 'state', region: 'North India' },
  { name: 'Jharkhand', type: 'state', region: 'East India' },
  { name: 'Karnataka', type: 'state', region: 'South India' },
  { name: 'Kerala', type: 'state', region: 'South India' },
  { name: 'Madhya Pradesh', type: 'state', region: 'Central India' },
  { name: 'Maharashtra', type: 'state', region: 'West India' },
  { name: 'Manipur', type: 'state', region: 'Northeast India' },
  { name: 'Meghalaya', type: 'state', region: 'Northeast India' },
  { name: 'Mizoram', type: 'state', region: 'Northeast India' },
  { name: 'Nagaland', type: 'state', region: 'Northeast India' },
  { name: 'Odisha', type: 'state', region: 'East India' },
  { name: 'Punjab', type: 'state', region: 'North India' },
  { name: 'Rajasthan', type: 'state', region: 'West India' },
  { name: 'Sikkim', type: 'state', region: 'Northeast India' },
  { name: 'Tamil Nadu', type: 'state', region: 'South India' },
  { name: 'Telangana', type: 'state', region: 'South India' },
  { name: 'Tripura', type: 'state', region: 'Northeast India' },
  { name: 'Uttar Pradesh', type: 'state', region: 'North India' },
  { name: 'Uttarakhand', type: 'state', region: 'North India' },
  { name: 'West Bengal', type: 'state', region: 'East India' },

  // Union Territories
  { name: 'Andaman & Nicobar Islands', type: 'ut', region: 'East India' },
  { name: 'Chandigarh', type: 'ut', region: 'North India' },
  { name: 'Dadra & Nagar Haveli and Daman & Diu', type: 'ut', region: 'West India' },
  { name: 'Delhi', type: 'ut', region: 'North India' },
  { name: 'Jammu & Kashmir', type: 'ut', region: 'North India' },
  { name: 'Ladakh', type: 'ut', region: 'North India' },
  { name: 'Lakshadweep', type: 'ut', region: 'South India' },
  { name: 'Puducherry', type: 'ut', region: 'South India' }
];

// Travel experiences
const TRAVEL_EXPERIENCES = [
  {
    id: 'exp-heritage',
    title: 'Historical Heritage',
    description: 'Walk inside grand sandstone forts, marble mausoleums, rock-cut caves, and ancient stupas.',
    filterCategory: 'Historical Places',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Agra_Fort_2.jpg/1280px-Agra_Fort_2.jpg',
    imageAlt: 'Warm red sandstone battlements and arched gateway of Agra Fort'
  },
  {
    id: 'exp-spiritual',
    title: 'Spiritual Tourism',
    description: 'Experience tranquil river ghats, gilded sanctuaries, Himalayan shrines, and monasteries.',
    filterCategory: 'Religious Places',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Kedarnath_Temple_in_Rainy_season.jpg/1280px-Kedarnath_Temple_in_Rainy_season.jpg',
    imageAlt: 'Stone spire of Kedarnath Temple framed by misty Himalayan peaks'
  },
  {
    id: 'exp-wildlife',
    title: 'Nature & Wildlife',
    description: 'Track Bengal tigers, Asiatic lions, one-horned rhinos, and migratory birds across wild reserves.',
    filterCategory: 'Wildlife & Nature',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Ranthambore_National_Park.JPG/1280px-Ranthambore_National_Park.JPG',
    imageAlt: 'Scenic lakes and rocky Aravalli hills inside Ranthambore National Park'
  },
  {
    id: 'exp-mountains',
    title: 'Mountain Adventures',
    description: 'Cross soaring Himalayan passes, wildflower meadows, alpine valleys, and scenic ridges.',
    filterCategory: 'Mountains',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Valley_of_flowers_national_park%2C_Uttarakhand%2C_India_03_%28edit%29.jpg/1280px-Valley_of_flowers_national_park%2C_Uttarakhand%2C_India_03_%28edit%29.jpg',
    imageAlt: 'Colorful alpine blossoms carpeting Valley of Flowers National Park in Uttarakhand'
  },
  {
    id: 'exp-beaches',
    title: 'Beaches & Coastal Tourism',
    description: 'Unwind along golden crescent bays, cliffside lighthouses, and crystal island reefs.',
    filterCategory: 'Beaches',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Kovalam_beach_trivandrum_kerala.jpg/1280px-Kovalam_beach_trivandrum_kerala.jpg',
    imageAlt: 'Palm-fringed coastline and iconic lighthouse at Kovalam Beach in Kerala'
  },
  {
    id: 'exp-food-culture',
    title: 'Food & Cultural Tourism',
    description: 'Savor fragrant regional thalis, artisan crafts, living traditions, and colorful festivals.',
    filterCategory: 'Cultural Destinations',
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/ef/Tradtional_Thali.jpg',
    imageAlt: 'Colorful traditional Indian vegetarian thali served with curries, bread, rice, and sweets'
  }
];

// Gallery photos
const GALLERY_ITEMS = [
  {
    id: 'gal-qutb-minar',
    category: 'Monuments',
    title: 'Qutb Minar Complex',
    location: 'New Delhi',
    caption: 'Soaring fluted red-sandstone minaret and carved arches dating back to the 12th century.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Qutub_Minar_an_Ancient_Architecture.jpg/1280px-Qutub_Minar_an_Ancient_Architecture.jpg',
    alt: 'Towering sandstone Qutb Minar rising beside ancient carved ruins in New Delhi'
  },
  {
    id: 'gal-victoria-memorial',
    category: 'Monuments',
    title: 'Victoria Memorial',
    location: 'Kolkata, West Bengal',
    caption: 'White Makrana marble monument reflected across formal gardens in the cultural heart of Kolkata.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Victoria_Memorial_situated_in_Kolkata.jpg/1280px-Victoria_Memorial_situated_in_Kolkata.jpg',
    alt: 'Illuminated marble dome and gardens of Victoria Memorial in Kolkata'
  },
  {
    id: 'gal-rohtang',
    category: 'Mountains',
    title: 'Rohtang Pass',
    location: 'Himachal Pradesh',
    caption: 'High mountain gateway where snow ridges connect the lush Kullu Valley to Lahaul.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Rohtang_Pass%2C_Himalayas%2C_Manali%2C_Himachal_Pradesh%2C_India_%282017%29.jpg/1280px-Rohtang_Pass%2C_Himalayas%2C_Manali%2C_Himachal_Pradesh%2C_India_%282017%29.jpg',
    alt: 'Snow-capped Himalayan ranges rising across Rohtang Pass near Manali'
  },
  {
    id: 'gal-kanchenjunga',
    category: 'Mountains',
    title: 'Mount Kangchenjunga',
    location: 'Sikkim & West Bengal',
    caption: 'The world’s third-highest peak glowing crisp white above the Eastern Himalayas.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Kangchenjunga_PangPema.JPG/1280px-Kangchenjunga_PangPema.JPG',
    alt: 'Towering snow-covered summit massif of Kangchenjunga under crisp mountain skies'
  },
  {
    id: 'gal-gokarna',
    category: 'Beaches',
    title: 'Om Beach',
    location: 'Gokarna, Karnataka',
    caption: 'A serene twin-cove shoreline naturally shaped like the auspicious Om symbol.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Om_Beach%2C_Gokarna%2C_Karnataka_2023-01-07-2.jpg/1280px-Om_Beach%2C_Gokarna%2C_Karnataka_2023-01-07-2.jpg',
    alt: 'Rocky green headlands curving around golden Om Beach in Gokarna, Karnataka'
  },
  {
    id: 'gal-kanyakumari',
    category: 'Beaches',
    title: 'Vivekananda Rock Memorial',
    location: 'Kanyakumari, Tamil Nadu',
    caption: 'Where the Arabian Sea, Bay of Bengal, and Indian Ocean converge off India’s southern tip.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/RockMemorial.jpg/1280px-RockMemorial.jpg',
    alt: 'Vivekananda Rock Memorial rising amidst crashing sea waves at Kanyakumari'
  },
  {
    id: 'gal-brihadisvara',
    category: 'Temples',
    title: 'Brihadisvara Temple',
    location: 'Thanjavur, Tamil Nadu',
    caption: '11th-century Chola granite marvel glowing golden beneath festive twilight lamps.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Brihadisvara_Temple_during_Maha_Shivaratri-WUS03611_%28edit%29.jpg/1280px-Brihadisvara_Temple_during_Maha_Shivaratri-WUS03611_%28edit%29.jpg',
    alt: 'Grand granite tower of Brihadisvara Temple illuminated against dusk skies in Thanjavur'
  },
  {
    id: 'gal-meenakshi',
    category: 'Temples',
    title: 'Meenakshi Amman Temple',
    location: 'Madurai, Tamil Nadu',
    caption: 'Rainbow-painted gateway towers crowded with thousands of finely sculpted mythological figures.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Madurai_Meenakshi_Temple_2009-11-18.jpg/1280px-Madurai_Meenakshi_Temple_2009-11-18.jpg',
    alt: 'Vibrant multicolored sculpture towers of Meenakshi Amman Temple in Madurai'
  },
  {
    id: 'gal-jog-falls',
    category: 'Waterfalls',
    title: 'Jog Falls',
    location: 'Shivamogga, Karnataka',
    caption: 'Four dramatic plumes of the Sharavathi River plunging 253 meters down forested cliffs.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Jog_Rani.JPG',
    alt: 'Tall silver cascade of Jog Falls tumbling down misty cliffs in Karnataka'
  },
  {
    id: 'gal-athirappilly',
    category: 'Waterfalls',
    title: 'Athirappilly Falls',
    location: 'Thrissur, Kerala',
    caption: 'Kerala’s largest waterfall rushing through emerald Western Ghats rainforests.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/The_View_of_the_Athirapally_Falls_during_the_onset_of_Monsoon.jpg/1280px-The_View_of_the_Athirapally_Falls_during_the_onset_of_Monsoon.jpg',
    alt: 'Powerful white curtain of Athirappilly Falls surrounded by dense green forest in Kerala'
  },
  {
    id: 'gal-nainital',
    category: 'Lakes',
    title: 'Nainital Lake',
    location: 'Uttarakhand',
    caption: 'Calm crescent lake nestled inside steep pine-covered Kumaon hillsides.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/The_Boat_and_The_Lake.jpg/1280px-The_Boat_and_The_Lake.jpg',
    alt: 'Colorful wooden boat resting on the serene waters of Nainital Lake, Uttarakhand'
  },
  {
    id: 'gal-pangong',
    category: 'Lakes',
    title: 'Pangong Tso',
    location: 'Ladakh',
    caption: 'Electric-blue high-altitude lake stretching silently beneath stark mineral peaks.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/High_altitude_Pangong_Lake.jpg/1280px-High_altitude_Pangong_Lake.jpg',
    alt: 'Vivid turquoise waters of high-altitude Pangong Lake framed by bare Ladakh peaks'
  },
  {
    id: 'gal-holi',
    category: 'Festivals',
    title: 'Holi — Festival of Colors',
    location: 'Across India',
    caption: 'Joyous spring celebration welcoming renewal, music, friendship, and vibrant gulal clouds.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Holi_Festival_of_Colors.jpg/1280px-Holi_Festival_of_Colors.jpg',
    alt: 'Revelers celebrating the joyous spring festival of Holi amidst clouds of colorful powder'
  },
  {
    id: 'gal-durga-puja',
    category: 'Festivals',
    title: 'Durga Puja Pandals',
    location: 'Kolkata, West Bengal',
    caption: 'Autumn festival turning city neighborhoods into illuminated open-air art galleries.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Chalta_Bagan_Durga_Puja_2019.jpg/1280px-Chalta_Bagan_Durga_Puja_2019.jpg',
    alt: 'Elaborately illuminated artistic pandal during Durga Puja celebrations in Kolkata'
  },
  {
    id: 'gal-diwali',
    category: 'Culture',
    title: 'Diwali — Festival of Lights',
    location: 'Across India',
    caption: 'Hand-crafted rangoli patterns and clay oil lamps illuminating doorways across the nation.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/The_Rangoli_of_Lights.jpg/1280px-The_Rangoli_of_Lights.jpg',
    alt: 'Glowing clay diyas encircling a vibrant floral rangoli pattern during Diwali'
  },
  {
    id: 'gal-kathakali',
    category: 'Culture',
    title: 'Kathakali Classical Dance',
    location: 'Kerala',
    caption: 'Expressive storytelling combining intricate hand-painted makeup, rhythm, and regal costumes.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Kathakali_-Play_with_Kaurava.jpg/1280px-Kathakali_-Play_with_Kaurava.jpg',
    alt: 'Classical Kathakali dancer in elaborate green makeup and crowned costume performing in Kerala'
  }
];

// Travel info cards
const TRAVEL_INFO = [
  {
    id: 'info-seasons',
    icon: 'sun',
    accent: true,
    title: 'Popular Travel Seasons',
    seasons: [
      {
        name: 'Winter',
        months: 'Oct – Mar',
        note: 'Best overall weather for Rajasthan, Kerala, Goa, Taj Mahal, heritage cities, and wildlife parks.'
      },
      {
        name: 'Summer',
        months: 'Apr – Jun',
        note: 'Prime season for Ladakh, Spiti, Himachal, Uttarakhand, Darjeeling, Sikkim, and high hill stations.'
      },
      {
        name: 'Monsoon',
        months: 'Jul – Sep',
        note: 'Lush emerald scenery in Meghalaya, Lonavala, Western Ghats waterfalls, and Kerala ayurvedic retreats.'
      }
    ]
  },
  {
    id: 'info-tips',
    icon: 'compass',
    accent: false,
    title: 'Basic Travel Tips',
    tips: [
      'Book popular trains, national park safaris, and festival-season stays well in advance.',
      'Check permit needs early for places like Arunachal Pradesh (ILP), Ladakh, and parts of Sikkim.',
      'Keep offline maps saved for hill roads and remote valleys where mobile signals fluctuate.',
      'Start monument visits right at sunrise for softer light, cooler weather, and calmer crowds.'
    ]
  },
  {
    id: 'info-etiquette',
    icon: 'heart',
    accent: true,
    title: 'Cultural Etiquette',
    tips: [
      'Remove footwear before entering temples, gurudwaras, mosques, and traditional homes.',
      'Dress modestly at religious sites — carrying a light scarf or shawl is always practical.',
      'Ask kindly before photographing individuals, local rituals, or temple interiors.',
      'Greet elders warmly with a smile and a respectful "Namaste" with folded palms.'
    ]
  },
  {
    id: 'info-packing',
    icon: 'bag',
    accent: false,
    title: 'General Packing Suggestions',
    tips: [
      'Breathable cotton layers for plains and coasts; fleece or thermal jacket for mountains.',
      'Comfortable broken-in walking shoes plus easy slip-on sandals for temple visits.',
      'Reusable filtered water bottle, sunscreen, hat, sunglasses, and compact umbrella.',
      'Basic travel first-aid kit, mosquito repellent, power bank, and Type C/D/M adapter.'
    ]
  },
  {
    id: 'info-responsible',
    icon: 'leaf',
    accent: false,
    title: 'Responsible Tourism',
    tips: [
      'Refill bottles instead of buying single-use plastics, especially in hills and islands.',
      'Maintain safe, quiet distances from wildlife and avoid feeding wild animals.',
      'Support local artisans, guides, homestays, and family-run eateries directly.',
      'Respect heritage stonework — never touch murals, carve initials, or leave litter behind.'
    ]
  },
  {
    id: 'info-photography',
    icon: 'camera',
    accent: true,
    title: 'Photography Tips',
    tips: [
      'Golden hour (first and last hour of daylight) brings sandstone and marble wonderfully to life.',
      'Check signage before using tripods, drones, or flash inside protected monuments.',
      'Frame reflections in palace pools, backwaters, and calm mountain lakes for clean symmetry.',
      'Balance sweeping wide landscapes with close-up textures of spices, textiles, and architecture.'
    ]
  }
];
