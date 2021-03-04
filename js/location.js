function createImagesCarousel(){
  
  const infowindow = document.getElementById("info");
  const header = infowindow.getElementById("header");
  let images = header.querySelectorAll("img");
  
  if(images.length <= 1) return;
  
  images.forEach((image, i) => {
    image.addClass("thumb");
    image.addEventListener("click",)
  })
  

}


function showLocation(id){

      let newZoom = (map.getZoom() >= 11) ? map.getZoom() : 11;  
      
      let location = locations.data.features.find(location => location.properties.id == id);
      
      if(!location) return;
  
      console.log(location.properties, [ location.geometry.coordinates[0], location.geometry.coordinates[1] ]);
  
      map.flyTo({
        center: [ location.geometry.coordinates[0], location.geometry.coordinates[1] ],
        zoom: newZoom
      });

      document.querySelectorAll('.marker_active').forEach(el => el.classList.remove('marker_active'))

      const infowindow = document.getElementById("info");
      const description = document.createElement("div");

      infowindow.innerHTML = `
        <div class="header" id="header">
          <h1>${ location.properties.name }</h1>
          ${ (location.properties.gx_media_links.length > 1) ?
            location.properties.gx_media_links.map((img,i) => `<img src='${img}' /> <span>${i+1}/${location.properties.gx_media_links.length}</span>`).join(" ") :
            `<img src='${location.properties.gx_media_links[0]}' />`
           }
        </div>
        <p class="description">
          ${ location.properties.description} — ${location.properties.authors.map(author => `<span class='author'>${author}</span>`).join(", ")}
        </p>
        <p class='tags'>
          ${location.properties.tags.map(tag => `<span class=''>${tag}</span>`).join(", ")}
        </p>
        <p>
          <a target="_blank" href="https://www.google.com/maps/search/?api=1&query=${location.geometry.coordinates[1]},${location.geometry.coordinates[0]}" class="button">details op Google Maps</a>
        </p>
      `;
  
      
      
      setState("info");

      document.getElementById(id).classList.add("marker_active");

    }