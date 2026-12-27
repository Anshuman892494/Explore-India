# Explore India — Discover the Beauty of India

**Live Demo:** [anshuman892494.github.io/Explore-India](https://anshuman892494.github.io/Explore-India/)

A modern, responsive Indian tourism discovery website built **purely with HTML5, CSS3, and Vanilla JavaScript** — no frameworks, no backend, no database, and no build step required. Open `index.html` directly in any browser to explore.

## Highlights

- **50 Curated Indian Destinations** organized across 6 regions: North India, South India, East India, West India, Central India, and Northeast India.
- **Instant Filtering & Synced Search:** Filter by region, 8 destination categories, or search live by place name, city, state, region, or category — synced between the hero bar and explorer.
- **Rich Destination Detail Modal:** Click any card or image to inspect a detailed overview, historical/cultural significance, nearby attractions, best time to visit, local cuisine, interesting facts, and a direct Google Maps link. Dismiss via close button, backdrop click, or `Escape`.
- **Indian States Explorer:** Interactive directory of all **28 States** and **8 Union Territories** with live destination counts and an inline preview panel (plus graceful region fallback where no featured entry is listed yet).
- **Popular Destinations & Travel Experiences:** Featured highlights (Kashmir, Goa, Kerala, Rajasthan, Ladakh, Meghalaya) and 6 travel experiences wired directly into the destination filter.
- **Photo Gallery & Full-Screen Lightbox:** Curated photography covering monuments, mountains, beaches, temples, waterfalls, lakes, festivals, and Indian culture with next/previous buttons, keyboard arrow support, touch swipe, and `Escape` to close.
- **Travel Information & About Section:** Concise guide covering travel seasons, etiquette, packing, responsible tourism, and photography tips.
- **Accessible & Resilient:** Semantic HTML5, keyboard focus management, lazy-loaded photography, `prefers-reduced-motion` support, and automatic fallback to a branded local SVG (`assets/images/placeholder-india.svg`) if any external image fails to load.

## Tech Stack

- **HTML5** (semantic markup, accessible ARIA dialogs and navigation)
- **CSS3** (custom properties, CSS Grid, Flexbox, responsive breakpoints, smooth transitions)
- **Vanilla JavaScript (ES6+)** (zero external libraries or frameworks, `file://`-safe global data script)

## Project Structure

```text
Explore-India/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── data/
│   └── destinations.js
├── assets/
│   ├── images/
│   │   └── placeholder-india.svg
│   └── icons/
│       └── logo-mark.svg
└── README.md
```

## Running Locally

1. Navigate to the `Explore-India/` folder.
2. Double-click `index.html` (or open it in Chrome, Edge, Firefox, or Safari).

No server, package installation, or build process is needed. All destination data is loaded synchronously via `<script src="data/destinations.js"></script>`, so it works directly over the `file://` protocol.

## Adding a New Destination

Open `data/destinations.js` and append a new object to `DESTINATIONS` following this structure:

```js
{
  id: 'unique-slug',
  name: 'Place Name',
  city: 'City / District',
  state: 'State or UT Name',
  region: 'North India', // North | South | East | West | Central | Northeast India
  category: 'Historical Places',
  categories: ['Historical Places', 'Cultural Destinations'],
  shortDescription: 'Concise 1–2 line summary for the card.',
  description: 'Detailed overview displayed in the modal.',
  significance: 'Historical or cultural significance.',
  attractions: ['Nearby Spot 1', 'Nearby Spot 2', 'Nearby Spot 3'],
  bestTime: 'October to March',
  localFood: ['Dish 1', 'Dish 2'],
  facts: ['Interesting fact 1.', 'Interesting fact 2.'],
  mapsQuery: 'Place Name, City, State, India',
  image: 'https://upload.wikimedia.org/...',
  imageAlt: 'Descriptive alt text for the photograph'
}
```

Counts in the region tabs, Popular Highlights, and Indian States Explorer update automatically from `DESTINATIONS`.

## Image Attribution

Destination, experience, and gallery photographs are loaded via HTTPS from **Wikimedia Commons** under their respective open Creative Commons or public-domain licenses, with graceful local SVG fallback (`assets/images/placeholder-india.svg`) when offline.
