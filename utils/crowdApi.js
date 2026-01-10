const axios = require("axios");

const API_KEY = process.env.GEOAPIFY_KEY;

async function getCrowdScore(lng, lat) {
  try {
    const res = await axios.get(
      "https://api.geoapify.com/v2/places",
      {
        params: {
          categories: "tourism",
          filter: `circle:${lng},${lat},5000`,
          limit: 100,
          apiKey: API_KEY
        }
      }
    );

    const count = res.data.features.length;

    if (count <= 10) return 5;
    if (count <= 30) return 10;
    if (count <= 60) return 15;
    return 20;

  } catch (err) {
    console.error("Geoapify crowd error:", err.message);
    return 8; // safe fallback
  }
}

module.exports = { getCrowdScore };

