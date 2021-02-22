let allTags = new Set();
let currentFilter = [];

function filterMarkers(){
  
}


async function createTagList(locations){
  
  //first we get all Tags 

  
   locations.data.features.forEach(function(_location) {
     
       _location.properties.tags.forEach(allTags.add, allTags);
      
   });
  
  const filterEl = document.getElementById("filter");


  allTags.forEach((tag, key, allTags) => {
    
    let tagEl = document.createElement("input");
    
    tagEl.type = "checkbox";
    tagEl.name = tag;
    tagEl.value = tag;
    tagEl.className = "tag";
    tagEl.innerHTML = tag;
    tagEl.checked = true;
    
    
    tagEl.addEventListener("click",e => {
      
    })
    
    filterEl.appendChild(tagEl);
  
  })
  
  

  
  
  
  return locations;

      

}