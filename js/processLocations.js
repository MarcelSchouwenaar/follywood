
function getHash(input){
  var hash = 0, len = input.length;
  for (var i = 0; i < len; i++) {
    hash  = ((hash << 5) - hash) + input.charCodeAt(i);
    hash |= 0; // to 32bit integer
  }
  hash = Math.abs(hash);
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
    
    // if(_location.properties.name.indexOf("Gaatkens") >= 0) console.log("Location",_location);
    
    if (!_location.properties.description || _location.properties.description == "") {
      _location.properties.description   = "";
      _location.properties.tags          = [""];
      _location.properties.authors       = ["FW"];
      i++
    } else {
      _location.properties.tags        = getHashTags(_location.properties.description);
      _location.properties.authors     = getAuthors(_location.properties.description, "FW");
      _location.properties.authors.forEach(author => {
        
        let authors = {
          "T": "Toon", "t": "Toon",
          "J": "Joost", "j": "Joost",
          "M": "Marcel", "m": "Marcel"
        }
        
        let newAuthor = authors[author.charAt(0)];
        author = newAuthor || "FW";
        
      })
      
      
    }

    if (!_location.properties.gx_media_links){
      _location.properties.gx_media_links = ["https://cdn.glitch.com/35c0f702-4b7f-4512-89ca-8f32ca8189c1%2Fplaceholder.svg?v=1616877460566"];
    } else {
      let _images = _location.properties.gx_media_links.split(" ");
      _location.properties.gx_media_links = _images.map(img => `https://follymaps.glitch.me/proxy?url=${img}`);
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
    _location.properties.description = trimSpaces(_location.properties.description);


  });
 
  
  
  
  return;
}
