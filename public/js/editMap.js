/*let map;
let marker;
let geocoder;
function initEditMap() {
  // map logic here
}

  const latInput = document.getElementById("lat");
  const lngInput = document.getElementById("lng");

  const lat = Number(latInput.value);
  const lng = Number(lngInput.value);

  map = new google.maps.Map(document.getElementById("map"), {
    center: { lat, lng },
    zoom: 14,
  });

  marker = new google.maps.Marker({
    position: { lat, lng },
    map,
  });

  map.addListener("click", (e) => {
    const newLat = e.latLng.lat();
    const newLng = e.latLng.lng();

    marker.setPosition(e.latLng);
    latInput.value = newLat;
    lngInput.value = newLng;
  });
}*/
let map;
let marker;

function initEditMap() {
  const latInput = document.getElementById("lat");
  const lngInput = document.getElementById("lng");

  const lat = Number(latInput.value);
  const lng = Number(lngInput.value);

  map = new google.maps.Map(document.getElementById("map"), {
    center: { lat, lng },
    zoom: 14,
  });

  marker = new google.maps.Marker({
    position: { lat, lng },
    map,
  });

  map.addListener("click", (e) => {
    const newLat = e.latLng.lat();
    const newLng = e.latLng.lng();

    marker.setPosition(e.latLng);
    latInput.value = newLat;
    lngInput.value = newLng;
  });
}


