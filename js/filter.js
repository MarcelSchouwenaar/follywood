let allTags = new Set();


function filterMarkers(){
  
}


async function createTagList(locations){
  
  //first we get all Tags 

  
   locations.data.features.forEach(function(_location) {
     
       _location.properties.tags.forEach(allTags.add, allTags);
      
   });
  
  const filterEl = document.getElementById("filter");


  allTags.forEach((tag, key, allTags) => {
    
    let tagEl = document.createElement("span");
    tagEl.className = "tag";
    tagEl.innerHTML = tag;
    
    filterEl.appendChild(tagEl);
  
  })
  
  

  
  
  
  return locations;

      

}