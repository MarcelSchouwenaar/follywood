async function addMarkers(){

  locations.data.features.forEach(function(marker) {

    // create a HTML element for each feature
    let markerEl = document.createElement('div');

    markerEl.className = 'marker';
    markerEl.id = marker.properties.id;
    markerEl.innerHTML = markerIcons[marker.properties.tags[0]] || markerIconDefault;
    markerEl.dataset.tags = marker.properties.tags.join(" ");
    markerEl.dataset.authors = marker.properties.authors.join(" ");

    markerEl.addEventListener("click",function(){

      let newZoom = (map.getZoom() >= 11) ? map.getZoom() : 11;  

      console.log("zoom",map.getZoom());

      map.flyTo({
        center: [ marker.geometry.coordinates[0], marker.geometry.coordinates[1] ],
        zoom: newZoom
      });

      document.querySelectorAll('.marker_active').forEach(el => el.classList.remove('marker_active'))

      const infowindow = document.getElementById("info");

      infowindow.innerHTML = `
        <div class='close button' onclick="setState('state_closed_info')">sluiten</div>
        <h1>${ marker.properties.name }</h1>
        <img src='${ marker.properties.gx_media_links }' />
        <p class="description">
          ${ marker.properties.description}
          <br> — ${marker.properties.authors.map(author => `<span class='author'>${author}</span>`).join(", ")}
        </p>
        <div>
          ${marker.properties.tags.map(tag => `<span class='tag'>${tag}</span>`).join("")}
        </div>
      `;
      
      setState("state_open_info");

      this.classList.add("marker_active");

    })

    // make a marker for each feature and add to the map
    new mapboxgl.Marker(markerEl)
      .setLngLat(marker.geometry.coordinates)
      .addTo(map);

  })
}