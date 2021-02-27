async function processLocations(_locations) {
  
  locations = {
    type: "geojson",
    data: _locations
  };

  locations.data.features.forEach(function(_location) {
    
    if (!_location.properties.description || _location.properties.description == "") {
      _location.properties.description   = "";
      _location.properties.tags          = ["no-tag"];
      _location.properties.authors       = ["no-authors"];
    } else {
      _location.properties.tags        = getHashTags(_location.properties.description);
      _location.properties.authors     = getAuthors(_location.properties.description);
    }

    if (!_location.properties.gx_media_links){
      _location.properties.gx_media_links = "./img/placeholder.svg";
    }
    
    //produce hash
    let id = [ marker.geometry.coordinates[0], marker.geometry.coordinates[1] ],


    
    
    //clean up
    _location.properties.description = removeHashTags(_location.properties.description);
    _location.properties.description = removeAuthors(_location.properties.description);
    _location.properties.description = _location.properties.description.replace(/<img[^>]*>/g,"")


    
  });
  
  
  return;
}
