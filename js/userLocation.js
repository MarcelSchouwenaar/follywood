function showUserLocationMarker(latLng) {
  
  let _userLocationMarkerEl = document.createElement("div");

  _userLocationMarkerEl.id = "userLocationMarker";
  _userLocationMarkerEl.innerHTML = "🔵";

  // make a marker for each feature and add to the map
  new mapboxgl.Marker(_userLocationMarker)
    .setLngLat(latLng)
    .addTo(map);
}
function removeUserLocationMarker(){
  let userLocationMarker = document.getElementById("userLocationMarker");
  userLocationMarker.remove();
}

function moveUserLocationMarker(latLng){
  userLocationMarker.setLatLng(LatLng)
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
    
  let lngLat = new LngLat(position.coords.longitude, position.coords.latitude);
  
  console.log(lngLat);
  
  let userLocationMarker = document.getElementById("userLocationMarker");
  if(!userLocationMarker) showUserLocation(lngLat);
  
  moveUserLocationMarker(lngLat);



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
