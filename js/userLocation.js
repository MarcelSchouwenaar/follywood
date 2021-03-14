let userLocationMarker = null;

//userLocationMarker.setPosition(LatLng)

function showUserLocationMarker() {
  // create a HTML element for each feature
  let markerEl = document.createElement("div");

  markerEl.className = "marker";
  markerEl.id = marker.properties.id;

  markerEl.innerHTML = marker.properties.icon;

  if (favorites.check(marker.properties.id))
    markerEl.classList.add("marker_favorite");

  // markerEl.innerHTML = markerIcons[marker.properties.tags[0]] || markerIconDefault;
  markerEl.dataset.tags = marker.properties.tags.join(" ");
  markerEl.dataset.authors = marker.properties.authors.join(" ");

  markerEl.addEventListener("click", () => showLocation(marker.properties.id));

  // make a marker for each feature and add to the map
  new mapboxgl.Marker(markerEl)
    .setLngLat(marker.geometry.coordinates)
    .addTo(map);
  i++;
}
function removeUserLocationMarker(){
  
}

let watchId = null;
function showUserLocation() {
  if (watchId) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
    showUserLocationEl.innerHTML = "Locatie tonen gestopt.";
    return;
  }
  if (navigator.geolocation) {
    watchId = navigator.geolocation.watchPosition(
      showPosition,
      showPositionError
    );
  } else {
    showUserLocationEl.innerHTML = "Je locatie kan niet bepaald worden.";
  }
}
function showPosition(position) {
  showUserLocationEl.innerHTML =
    "Latitude: " +
    position.coords.latitude +
    "<br>Longitude: " +
    position.coords.longitude;
}
function showPositionError(error) {
  switch (error.code) {
    case error.PERMISSION_DENIED:
      x.innerHTML = "User denied the request for Geolocation.";
      break;
    case error.POSITION_UNAVAILABLE:
      x.innerHTML = "Location information is unavailable.";
      break;
    case error.TIMEOUT:
      x.innerHTML = "The request to get user location timed out.";
      break;
    case error.UNKNOWN_ERROR:
      x.innerHTML = "An unknown error occurred.";
      break;
  }
}
