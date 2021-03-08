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


function filterMarkers() {
  
  const currentFilter = getCurrentFilter();
  let i = 0;
  let allMarkers = document.querySelectorAll(".marker");

  allMarkers.forEach(marker => {
    const tags = marker.dataset.tags.split(" ");
    marker.style.visibility = "hidden";
    
    if(findCommonTags(tags, currentFilter)){
      marker.style.visibility = "visible";
      i++;
    }
    if(currentFilter.indexOf("❤️") >= 0 && marker.classList.indexOf("marker_favorite") >= 0){
      marker.style.visibility = "visible";
    }
  });
}

function filterGallery(){
    
  var bounds = map.getBounds();
  const currentFilter = getCurrentFilter();

  let visibleLocations = locations.data.features.filter(function(location) {
    var ll = new mapboxgl.LngLat(location.geometry.coordinates[0],location.geometry.coordinates[1]);
    
    //  if(currentFilter.indexOf("❤️") >= 0 && marker.classList.indexOf("marker_favorite") >= 0){
    //   marker.style.visibility = "visible";
    // }
    
    let isInBounds = bounds.contains(ll);
    let isInFilter = findCommonTags(location.properties.tags, currentFilter);
    let isFavorite = (currentFilter.indexOf("❤️") && favorites.find(fav => fav.id == location.properties.id);
    
    return isInBounds && (isInFilter || isFavorite);
  });

  const listItems = document.querySelectorAll(".listItem");
  listItems.forEach(listItem => listItem.style.display = "none");
    
  visibleLocations.forEach(location => {
    let listItem = document.getElementById("listItem_"+location.properties.id);
    if(listItem)  listItem.style.display = "inline-block";
  })
   
}
function filter(){
   
  filterMarkers();
  filterGallery();
  
  
}