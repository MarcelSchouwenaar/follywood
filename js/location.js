function showLocation(id){

      let newZoom = (map.getZoom() >= 11) ? map.getZoom() : 11;  

      console.log("zoom",map.getZoom());
      
      let location = locations.data.features.find(location => location.properties.id == id);
      
      if(!location) return;
  
      console.log([ location.geometry.coordinates[0], location.geometry.coordinates[1] ]);
  
      map.flyTo({
        center: [ location.geometry.coordinates[0], location.geometry.coordinates[1] ],
        zoom: newZoom
      });

      document.querySelectorAll('.marker_active').forEach(el => el.classList.remove('marker_active'))

      const infowindow = document.getElementById("info");
// https://www.google.com/maps/search/?api=1&query=centurylink+field
      infowindow.innerHTML = `
        <div class="header">
          <h1>${ location.properties.name }</h1>
          <img src='${ location.properties.gx_media_links }' />
        </div>
        <p class="description">
          ${ location.properties.description}
          <br> — ${location.properties.authors.map(author => `<span class='author'>${author}</span>`).join(", ")}
        </p>
        <p>
          <a href="ttps://www.google.com/maps/search/?api=1&query=${ location.properties.name }," class="button">Details on Google Maps</a>
        </p>
        <div>
          ${location.properties.tags.map(tag => `<span class='tag'>${tag}</span>`).join("")}
        </div>
      `;
      
      setState("info");

      document.getElementById(id).classList.add("marker_active");

    }