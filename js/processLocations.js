function getHash(input){
  var hash = 0, len = input.length;
  for (var i = 0; i < len; i++) {
    hash  = ((hash << 5) - hash) + input.charCodeAt(i);
    hash |= 0; // to 32bit integer
  }
  return hash;
}
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

async function processLocations(_locations) {
  
  console.log("Number of locations",_locations.length);
  
  locations = {
    type: "geojson",
    data: _locations
  };
  let i = 0;

  let shuffledLocations = shuffle(locations.data.features);
  shuffledLocations.forEach(function(_location) {
    
    if (!_location.properties.description || _location.properties.description == "") {
      _location.properties.description   = "";
      _location.properties.tags          = ["no-tag"];
      _location.properties.authors       = ["FW"];
      i++
    } else {
      _location.properties.tags        = getHashTags(_location.properties.description);
      _location.properties.authors     = getAuthors(_location.properties.description);
      _location.properties.authors     = (_location.properties.authors.length == 0)
      _location.properties.authors.forEach(author => {
        
        let authors = {
          "T": "Toon",
          "t": "Toon",
          "J": "Joost",
          "j": "Joost",
          "M": "Marcel",
          "m": "Marcel"
        }
        
        let newAuthor = authors[author.charAt(0)];
        
        console.log("Found",author,"now:",newAuthor);
        
        author = newAuthor || "FW";
        
      })
      
      
    }

    if (!_location.properties.gx_media_links){
      _location.properties.gx_media_links = ["./img/placeholder.svg"];
    } else {
      _location.properties.gx_media_links = _location.properties.gx_media_links.split(" ");
    }
   
    let locationIconAndTag             = getIconAndTag(_location.properties.tags);
    _location.properties.tags          = locationIconAndTag.tags;
    _location.properties.icon          = locationIconAndTag.icon;

    
    //produce hash
    const id = getHash([ _location.geometry.coordinates[0], _location.geometry.coordinates[1] ].join(", "));
    _location.properties.id = id;
   
    
    //clean up
    _location.properties.description = removeHashTags(_location.properties.description);
    _location.properties.description = removeAuthors(_location.properties.description);
    _location.properties.description = removeImages(_location.properties.description);
    
    if(_location.properties.name == "uitkijktoren Puyenbroeck"){
      console.log(_location.properties)
    }
    
  });
 
  console.log("Number of locations",locations.data.features.length,"no-tag:",i);


  
  
  
  return;
}
