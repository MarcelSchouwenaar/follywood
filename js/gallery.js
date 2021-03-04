async function createGallery() {
  
  const listEl = document.getElementById("list");
 
  listEl.innerHTML = locations.data.features
    .map(location => {
        let el = `
          <div class="listItem" id="listItem_${location.properties.id}">
            <div class="listItemImg" onclick="showLocation(${location.properties.id})" style="background-image:url('${ location.properties.gx_media_links[0] }')"></div>
            <h3>${location.properties.name}</h3>
          </div>
        `        
        return el;
        })
    .join("");
  
  return
}
