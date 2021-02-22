function filterMarkers(){
  
  
  
  
}


async function createTagList(locations){
  
  //first we get all Tags 
  let allTags = new Set();


  
  locations.data.features.forEach(function(_location) {
     
       _location.properties.tags.forEach(allTags.add, allTags);
      
   });
  
  const filterEl = document.getElementById("filter");

  allTags.forEach((tag, key, allTags) => {
    
    let tagEl = document.createElement("input");
    let tagLbl = document.createElement("label");
    let tagSpan = document.createElement("span");
    
    tagEl.type = "checkbox";
    tagEl.name = tag;
    tagEl.value = tag;
    tagEl.innerHTML = tag;
    tagEl.checked = true;
    
    tagLbl.for = tag;
    tagLbl.className = "tagLbl";
    
    tagSpan.className = "tag";
    tagSpan.innerHTML = tag;
    
    tagEl.addEventListener("click",filterMarkers);
  
    tagLbl.appendChild(tagEl);
    tagLbl.appendChild(tagSpan);
    
    filterEl.appendChild(tagLbl);

  
  })
  
  

  
  
  
  return locations;

      

}