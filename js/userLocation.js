let userLocationMarker = null;

//userLocationMarker.setPosition(LatLng)

function showUserLocationMarker(latLng) {
  
  
  // create a HTML element for each feature
  let markerEl = document.createElement("div");

  markerEl.id = "userLocationMarker";
  markerEl.innerHTML = marker.properties.icon;

  // make a marker for each feature and add to the map
  new mapboxgl.Marker(markerEl)
    .setLngLat(latLng)
    .addTo(map);
}
function removeUserLocationMarker(){
  let userLocationMarker = document.getElementById("userLocationMarker");
  userLocationMarker.remove();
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
