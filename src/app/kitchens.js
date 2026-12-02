export const markets = [
  {
    id: "surat",
    city: "Surat",
    state: "Gujarat",
    area: "Vesu",
    region: "Gujarat",
    photoAlt: "Aerial view of the Tapi river and Surat",
    aliases: [],
    coordinates: [21.17, 72.83],
  },
  {
    id: "ahmedabad",
    city: "Ahmedabad",
    state: "Gujarat",
    area: "Bodakdev",
    region: "Gujarat",
    photoAlt: "Sabarmati Riverfront in Ahmedabad",
    aliases: ["Amdavad"],
    coordinates: [23.02, 72.57],
  },
  {
    id: "mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    area: "Andheri",
    region: "Maharashtra",
    photoAlt: "Mumbai skyline from Marine Drive",
    aliases: ["Bombay"],
    coordinates: [19.08, 72.88],
  },
  {
    id: "pune",
    city: "Pune",
    state: "Maharashtra",
    area: "Kharadi",
    region: "Maharashtra",
    photoAlt: "Shaniwar Wada in Pune",
    aliases: ["Poona"],
    coordinates: [18.52, 73.86],
  },
  {
    id: "bengaluru",
    city: "Bengaluru",
    state: "Karnataka",
    area: "Koramangala",
    region: "South India",
    photoAlt: "Vidhana Soudha in Bengaluru",
    aliases: ["Bangalore"],
    coordinates: [12.97, 77.59],
  },
  {
    id: "hyderabad",
    city: "Hyderabad",
    state: "Telangana",
    area: "Gachibowli",
    region: "South India",
    photoAlt: "Charminar in Hyderabad",
    aliases: [],
    coordinates: [17.39, 78.49],
  },
  {
    id: "new-delhi",
    city: "New Delhi",
    state: "Delhi",
    area: "Saket",
    region: "North India",
    photoAlt: "India Gate in New Delhi",
    aliases: ["Delhi NCR", "NCR"],
    coordinates: [28.61, 77.21],
  },
  {
    id: "jaipur",
    city: "Jaipur",
    state: "Rajasthan",
    area: "Malviya Nagar",
    region: "North India",
    photoAlt: "Hawa Mahal in Jaipur",
    aliases: [],
    coordinates: [26.91, 75.79],
  },
];

export const kitchens = markets.map((market) => ({
  ...market,
  name: market.area,
  path: `/locations/${market.id}/${market.area.toLowerCase().replaceAll(" ", "-")}`,
}));

const regionNames = [...new Set(markets.map(({ region }) => region))];
export const regions = regionNames.map((region) => [
  region,
  ...markets
    .filter((market) => market.region === region)
    .map(({ city }) => city),
]);

export function placeName({ city, state }) {
  return city === "New Delhi" ? city : `${city}, ${state}`;
}

export function locationHref(place) {
  return place
    ? { pathname: "/locations", query: { city: place } }
    : "/locations";
}

export function inquiryHref(place, goal) {
  return {
    pathname: "/pricing",
    query: { ...(place && { city: place }), ...(goal && { goal }) },
  };
}

export function imagePath(name) {
  return `/cloudkitchens/${name}.webp`;
}

export function cityImagePath(id) {
  return `/indian-cities/${id}.webp`;
}

export function matchesLocation(market, query) {
  const searchable = [market.area, market.city, market.state, ...market.aliases]
    .join(" ")
    .toLowerCase();
  return query
    .trim()
    .toLowerCase()
    .split(/[\s,]+/)
    .every((word) => searchable.includes(word));
}
