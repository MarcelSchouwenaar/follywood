function getHash(input){
  var hash = 0, len = input.length;
  for (var i = 0; i < len; i++) {
    hash  = ((hash << 5) - hash) + input.charCodeAt(i);
    hash |= 0; // to 32bit integer
  }
  return hash;
}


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
    const id = getHash([ _location.geometry.coordinates[0], _location.geometry.coordinates[1] ].join(", "));
    _location.properties.id = id;
    
    
    //clean up
    _location.properties.description = removeHashTags(_location.properties.description);
    _location.properties.description = removeAuthors(_location.properties.description);
    _location.properties.description = _location.properties.description.replace(/<img[^>]*>/g,"")


    
  });
  
  
  return;
}
