async function createGallery() {
  const listEl = document.getElementById("list");
  
  listEl.innerHTML = locations
    .map(location => {
        return `
          <div class="listItem" id="listItem_${location.properties.id}">
            <div class="listItemImg" onclick="" style="background-image:url('${ location.properties.gx_media_links }')"></div>
            <h3>${location.properties.name}</h3>
          </div>
        `;
    }).join("");
}
