function filterMarkers(){
  
}


async function createTagList(locations){
  
  //first we get all Tags 
  let allTags = new Set();

  
   locations.data.features.forEach(function(_location) {
     
       _location.properties.tags.forEach(allTags.add, allTags);

   });

  


  
  
  
  return locations;

      

}