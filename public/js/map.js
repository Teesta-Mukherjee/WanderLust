let map;
let marker;
let geocoder;

function initMap() {
  if (!mapData || !mapData.coordinates) return;

  const [lng, lat] = mapData.coordinates;

  const map = new google.maps.Map(document.getElementById("map"), {
    center: { lat, lng },
    zoom: 14,
    mapTypeControl: true,
    streetViewControl: false,
    fullscreenControl: true,
  });

  new google.maps.Marker({
    position: { lat, lng },
    map,
    animation: google.maps.Animation.DROP,
  });
}
