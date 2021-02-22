async function processLocations(locations) {
  let _locations = {
    type: "geojson",
    data: locations
  };

  _locations.data.features.forEach(function(_location) {
    if (!_location.properties.description) {
      _location.properties.description = "[geen beschrijving]";
    }

    if (_location.properties.description != "") {
      _location.properties.tags = getHashTags(_location.properties.description);
      _location.properties.authors = getAuthors(
        _location.properties.description
      );
      _location.properties.description = removeHashTags(
        _location.properties.description
      );
      _location.properties.description = removeAuthors(
        _location.properties.description
      );
    }
    
    if(_location.properties.tags.length == 0){
      _location.properties.tags = ["no-tag"];
    }
   
    if(_location.properties.authors.length == 0){
      _location.properties.authors = ["no-authors"];
    }

    if (!_location.properties.gx_media_links)
      _location.properties.gx_media_links = "./img/placeholder.svg";
  });

  return _locations;
}
