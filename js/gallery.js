
function createGallery(map, locations){

  
  var bounds = map.getBounds();
  
  let visibleLocations = locations.data.features.filter(function(location) {
    
      var ll = new mapboxgl.LngLat(location.geometry.coordinates[0], location.geometry.coordinates[1]);
      return (bounds.contains(ll)); // = true
    
  })
  
  
  const listEl = document.getElementById("list");
  
  listEl.innerHTML = visibleLocations.map(location =>{
    
  }).j


  

  
  
    
  
}
