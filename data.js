/* ============ DATA ============
   Change SPOTS and START_VIEW to use your own location.
   Coordinates are approximate - verify them on Google Maps. */

const SPOTS = [
  { id: 1, name: "Puerto Princesa Underground River", category: "Nature", icon: "🦇",
    lat: 10.1672, lng: 118.9206,
    desc: "A UNESCO World Heritage Site and one of the New 7 Wonders of Nature. Paddle through a long underground river with huge caverns." },
  { id: 2, name: "El Nido Big Lagoon", category: "Beaches", icon: "🏝️",
    lat: 11.2005, lng: 119.3110,
    desc: "Emerald waters surrounded by towering limestone cliffs. Best explored by kayak on island-hopping Tour A." },
  { id: 3, name: "Kayangan Lake, Coron", category: "Adventure", icon: "🤿",
    lat: 11.9958, lng: 120.1669,
    desc: "Often called the cleanest lake in Asia. Hike the viewpoint steps, then swim in crystal-clear water." },
  { id: 4, name: "Nacpan Beach", category: "Beaches", icon: "🏖️",
    lat: 11.3017, lng: 119.3950,
    desc: "A long stretch of golden sand and calm waves, great for sunsets and a quieter beach day." },
  { id: 5, name: "Honda Bay Island Hopping", category: "Adventure", icon: "⛵",
    lat: 9.9667, lng: 118.8333,
    desc: "Hop between Starfish Island, Luli Island and Cowrie Island for snorkeling and sandbars." },
  { id: 6, name: "Port Barton", category: "Nature", icon: "🐢",
    lat: 10.4083, lng: 119.1500,
    desc: "A laid-back fishing village with calm bays, coral gardens and waterfalls nearby." },
  { id: 7, name: "Baker's Hill / Plaza Cuartel Area", category: "Heritage", icon: "🏛️",
    lat: 9.7392, lng: 118.7353,
    desc: "Puerto Princesa city center: Plaza Cuartel recalls WWII history. Pair it with a city heritage walk." }
];

const START_VIEW = { center: [10.6, 119.3], zoom: 8 };

const CATEGORY_COLORS = {
  Nature: "#43a047",
  Beaches: "#29b6f6",
  Adventure: "#fb8c00",
  Heritage: "#ab47bc"
};
