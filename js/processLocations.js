function getHash(input){
  var hash = 0, len = input.length;
  for (var i = 0; i < len; i++) {
    hash  = ((hash << 5) - hash) + input.charCodeAt(i);
    hash |= 0; // to 32bit integer
  }
  return hash;
}
function findCommonTags(arr1, arr2) { 
    return arr1.some(item => arr2.includes(item)) 
} 


async function processLocations(_locations) {
  
  console.log("Number of locations",_locations.length);
  
  locations = {
    type: "geojson",
    data: _locations
  };
  let i = 0;

  locations.data.features.forEach(function(_location) {
    
    if (!_location.properties.description || _location.properties.description == "") {
      _location.properties.description   = "";
      _location.properties.tags          = ["no-tag"];
      _location.properties.authors       = ["no-authors"];
      i++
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
  console.log("Number of locations",locations.data.features.length,"no-tag:",i);


  
  
  
  return;
}
