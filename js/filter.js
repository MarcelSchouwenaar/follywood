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
    // if(findCommonTags(tags, currentFilter)){
      marker.style.visibility = "visible";
      i++;
    // }
  });
  console.log("currently showing",i,"markers");
}
function filterGallery(){
    
  var bounds = map.getBounds();
  const currentFilter = getCurrentFilter();

  let visibleLocations = locations.data.features.filter(function(location) {
    var ll = new mapboxgl.LngLat(location.geometry.coordinates[0],location.geometry.coordinates[1]);
    return bounds.contains(ll) && findCommonTags(location.properties.tags, currentFilter); // = true
  });

  const listItems = document.querySelectorAll(".listItem");
  listItems.forEach(listItem => listItem.style.display = "none");
  
 //aantal locaties:    `<div> ${ visibleLocations.length } locaties </div>` + 
  
  console.log("currently showing",visibleLocations.length,"locations in gallery");


  visibleLocations.forEach(location => {
    let listItem = document.getElementById("listItem_"+location.properties.id);
    if(listItem)  listItem.style.display = "inline-block";
  })
}
function filter(){
  
  filterMarkers();
  filterGallery();
  
  
}