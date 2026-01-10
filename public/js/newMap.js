let map;
let marker;
let geocoder;

function initMap() {
  geocoder = new google.maps.Geocoder();

  const defaultCenter = { lat: 22.5726, lng: 88.3639 };

  map = new google.maps.Map(document.getElementById("map"), {
    center: defaultCenter,
    zoom: 12,
  });

  // manual click override
  map.addListener("click", (e) => {
    placeMarker(e.latLng);
  });

  const locationInput = document.querySelector(
    'input[name="listing[location]"]'
  );
  const countryInput = document.querySelector(
    'input[name="listing[country]"]'
  );

  // auto-geocode on blur (nice UX)
  locationInput?.addEventListener("blur", () =>{
  const location = locationInput.value.trim();
  const country = countryInput?.value.trim();
    if (!location) return;
  const address = country ? `${location}, ${country}` : location;
  geocodeAddress(address);
});
}
    function geocodeAddress(address) {
       const cleanAddress = address.replace(/\s+/g, " ").trim();

  geocoder.geocode({ address: cleanAddress }, (results, status) => {
    if (status === "OK" && results.length) {
      const loc = results[0].geometry.location;
      map.setCenter(loc);
      map.setZoom(14);
      placeMarker(loc);
    }
    // no alerts, backend will handle failures
  });
}

function placeMarker(latLng) {
  if (marker) {
    marker.setPosition(latLng);
  } else {
    marker = new google.maps.Marker({
      position: latLng,
      map,
    });
  } 
  document.getElementById("lat").value = latLng.lat();
  document.getElementById("lng").value = latLng.lng();
}
