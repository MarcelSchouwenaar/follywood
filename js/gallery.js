function findCommonTags(arr1, arr2) { 
    return arr1.some(item => arr2.includes(item)) 
} 

function getCurrentFilter() {
  const filterEl = document.getElementById("filter");

  let selectedTags = filterEl.querySelectorAll("input:checked");
  let currentFilter = [];

  selectedTags.forEach(tagEl => {
    currentFilter.push(tagEl.value);
  });

  return currentFilter;
}

function createGallery(map, locations) {
  
  var bounds = map.getBounds();
  const currentFilter = getCurrentFilter();

  let visibleLocations = locations.data.features.filter(function(location) {
    var ll = new mapboxgl.LngLat(location.geometry.coordinates[0],location.geometry.coordinates[1]);
    return bounds.contains(ll) && findCommonTags(location.properties.tags, currentFilter); // = true
  });

  const listEl = document.getElementById("list");

  listEl.innerHTML = visibleLocations
    .map(location => {
        return `
          <div class="listItem">
            <div class="listItemImg" style="background-image:url('${ location.properties.gx_media_links }')"></div>
            <h3>${location.properties.name} (${ visibleLocations.length })</h3>
          </div>
        `;
    }).join("");
}
