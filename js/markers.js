async function addMarkers(){

  locations.data.features.forEach(function(marker) {

    // create a HTML element for each feature
    let markerEl = document.createElement('div');

    markerEl.className = 'marker';
    markerEl.id = marker.properties.id;
    markerEl.innerHTML = markerIcons[marker.properties.tags[0]] || markerIconDefault;
    markerEl.dataset.tags = marker.properties.tags.join(" ");
    markerEl.dataset.authors = marker.properties.authors.join(" ");

    markerEl.addEventListener("click",() => showLocation(marker.properties.id));

    // make a marker for each feature and add to the map
    new mapboxgl.Marker(markerEl)
      .setLngLat(marker.geometry.coordinates)
      .addTo(map);

  })
}