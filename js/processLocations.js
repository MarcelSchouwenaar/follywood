async function processLocations(locations) {
  
  let _locations = {
    type: "geojson",
    data: locations
  };

  _locations.data.features.forEach(function(_location) {
    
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
    
    //clean up
    _location.properties.description = removeHashTags(_location.properties.description);
    _location.properties.description = removeAuthors(_location.properties.description);
    
    
    
  });

  return _locations;
}
