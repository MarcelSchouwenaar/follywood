function showLocation(id){

      let newZoom = (map.getZoom() >= 11) ? map.getZoom() : 11;  

      console.log("zoom",map.getZoom());
      
      let location = locations.data.features.find(location => location.properties.id == id);
      
      if(!location) return;
  

      map.flyTo({
        center: [ location.geometry.coordinates[0], location.geometry.coordinates[1] ],
        zoom: newZoom
      });

      document.querySelectorAll('.marker_active').forEach(el => el.classList.remove('marker_active'))

      const infowindow = document.getElementById("info");

      infowindow.innerHTML = `
        <div class='close button' onclick="setState('state_closed_info')">sluiten</div>
        <h1>${ location.properties.name }</h1>
        <img src='${ location.properties.gx_media_links }' />
        <p class="description">
          ${ location.properties.description}
          <br> — ${location.properties.authors.map(author => `<span class='author'>${author}</span>`).join(", ")}
        </p>
        <div>
          ${location.properties.tags.map(tag => `<span class='tag'>${tag}</span>`).join("")}
        </div>
      `;
      
      setState("state_open_info");

      document.getElementById(id).classList.add("marker_active");

    }