const data = [
  {
    title: "Swiss Alpine Ski Chalet",
    description:
       ` 1)Camping spots and open outdoor areas are located nearby for overnight or day experiences.

        2)Trekking, hiking, or climbing routes are accessible depending on the season.

        3)Bonfire setups or group outdoor activities are available on select days.

        4)Scenic viewpoints and exploration trails attract adventure-focused travelers.`,
    price: 3000,
    capacity: 2,
    location: "Zermatt",
    country: "Switzerland",
    category: "adventure",
    contact: "owner.swiss@wanderlust.com",
    crowdLevel: 8,
    geometry: {
      type: "Point",
      coordinates: [7.7491, 46.0207],
    },
    image: {
       url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      filename: "swiss-chalet",
    },
  },

  {
    title: "Rishikesh Riverside Retreat",
    description:
      `1)meditation with white noice every morning in meditation hall

2)yoga meet in nature (no extra charges)

3)Calm surroundings allow for quiet routines, journaling, or mindful walks.`,
    price: 1800,
    capacity: 4,
    location: "Rishikesh",
    country: "India",
    category: "healing",
    contact: "host.india@wanderlust.com",
    crowdLevel: 4,
    geometry: {
      type: "Point",
      coordinates: [78.2676, 30.0869],
    },
    image: {
       url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
      filename: "rishikesh-retreat",
    },
  },

  {
    title: "Serengeti Safari Lodge",
    description:  ` 1)Camping spots and open outdoor areas are located nearby for overnight or day experiences.

        2)Trekking, hiking, or climbing routes are accessible depending on the season.

        3)Bonfire setups or group outdoor activities are available on select days.`,
     
    price: 3500,
    capacity: 4,
    location: "Serengeti National Park",
    country: "Tanzania",
    category: "adventure",
    contact: "owner.swiss@wanderlust.com",
    crowdLevel: 3,
    geometry: {
      type: "Point",
      coordinates: [34.6857, -2.3333],
    },
    image: {
        url: "https://images.unsplash.com/photo-1578894381163-e72c17f2d45f",
      filename: "serengeti-safari",
    },
  },

  {
    title: "Ubud Forest Healing Villa",
    description:
     `1)Traditional Balinese massage know for for acupressure(transpotation free extra charges for massage)
      2)Lavender range experience(no extra charges)
      3)1 day camping with fellow travellers to ubud waterfall (with all arrangements)`,
    price: 2600,
    capacity: 1,
    location: "Ubud, Bali",
    country: "Indonesia",
    category: "healing",
    contact: "host.india@wanderlust.com",
    crowdLevel: 3,
    geometry: {
      type: "Point",
      coordinates: [115.2625, -8.5069],
    },
    image: {
       url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
      filename: "ubud-healing",
    },
  },

  {
    title: "New York City Skyline Apartment",
    description:
       ` 1)bungee jumping

        2)Trekking, hiking, or climbing routes are accessible depending on the season.

        3)Bonfire setups or group outdoor activities are available on select days.

        4)lavender range`,
    price: 4200,
    capacity: 1,
    location: "New York City",
    country: "USA",
    category: "adventure",
    contact: "stay.support@wanderlust.com",
    crowdLevel: 9,
    geometry: {
      type: "Point",
      coordinates: [-74.006, 40.7128],
    },
    image: {
      url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
      filename: "nyc-apartment",
    },
  },


  {
    title: "Manali Mountain Adventure Cabin",
    description:
       ` 1)Camping spots and open outdoor areas are located nearby for overnight or day experiences.

        2)Trekking, hiking, or climbing routes are accessible depending on the season.

        3)Free trasportation to river crossing spot (extra charges applicable for the activity) 

        4)Scenic viewpoints and exploration trails attract adventure-focused travelers.
        5) jamming sessions every friday(no extra charges for food)`,
    price: 1900,
    capacity: 2,
    location: "Manali",
    country: "India",
    category: "adventure",
    contact: "host.india@wanderlust.com",
    crowdLevel: 5,
    geometry: {
      type: "Point",
      coordinates: [77.1892, 32.2396],
    },
    image: {
      url: "https://images.unsplash.com/photo-1542718610-a1d656d1884c",
      filename: "manali-cabin",
    },
  },

  {
    title: "Goa Beach Party Villa",
    description:
     `1)Nightclubs are located under 1km, including popular local spots known for music.

2)Bonfire evenings are organised every Tuesday and Friday (no extra charges).

3)Live music or DJ nights are common during weekends and festive seasons.

4)Late-night food joints and social hangout places are easily accessible from the stay.
5)pool party every friday saturday and sunday`,
    price: 2800,
    capacity: 4,
    location: "Goa",
    country: "India",
    category: "party",
    contact: "stay.support@wanderlust.com",
    crowdLevel: 9,
    geometry: {
      type: "Point",
      coordinates: [73.8567, 15.2993],
    },
    image: {
      url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
      filename: "goa-villa",
    },
  },
];

module.exports = { data };
