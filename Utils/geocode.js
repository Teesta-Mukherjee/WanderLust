const axios = require("axios");

const GEOAPIFY_KEY = process.env.GEOAPIFY_KEY;

module.exports.geocodeLocation = async (address) => {
  try {
    const res = await axios.get(
      "https://api.geoapify.com/v1/geocode/search",
      {
        params: {
          text: address,
          limit: 1,
          apiKey: GEOAPIFY_KEY,
        },
      }
    );

    if (!res.data.features.length) return null;

    const [lng, lat] = res.data.features[0].geometry.coordinates;
    return { lat, lng };
  } catch (e) {
    return null;
  }
};
