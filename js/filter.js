const filterEl = document.getElementById("filter");


function filterMarkers() {
    let selectedTags = filterEl.querySelectorAll("input:checked");
    let currentFilter = [];
    
    selectedTags.forEach(tagEl => { currentFilter.push(tagEl.value) });
  
    let allMarkers = document.querySelectorAll(".marker");
    
    allMarkers.forEach(marker => {
      marker.style.display = "none";
      const tags = marker.dataset.tags;
      if(tags != ""){
        
      }
      
    })


       
    
  }

async function createTagList(locations) {
  //first we get all Tags
  let allTags = new Set();



  locations.data.features.forEach(function(_location) {
    _location.properties.tags.forEach(allTags.add, allTags);
  });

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

    tagEl.addEventListener("click", filterMarkers);

    tagLbl.appendChild(tagEl);
    tagLbl.appendChild(tagSpan);

    filterEl.appendChild(tagLbl);
 
  });


  return locations;
}
