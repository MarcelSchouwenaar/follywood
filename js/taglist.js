let firstClick = true;

async function createTagList() {
  //first we get all Tags
  
  const filterEl = document.getElementById("filter");
  // let defaultTopLevelTags = ["kunst", "uitzicht", "tuin", "gebouw","pad","❤️"];

  // let defaultTopLevelTags = ["kunst", "uitzicht", "tuin", "gebouw","❤️"];
  
  
  
  /*
  
    How it works
    - as soon as a tag is selected / unselected, we propagate down tagsystem object to find all keys
  
  */
  
  Object.entries(tagsystem).forEach(tagObj => {
    
    let [tag, value] = tagObj;
    tag = tag.toLowerCase();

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
    
    let markerIcon = markerIcons[tag] || markerIconDefault;
    
    tagSpan.innerHTML = tag;
    
    tagEl.addEventListener("click", e => {
        
      if(firstClick){
        filterEl.querySelectorAll("input[type=checkbox]").forEach(tag => tag.checked = false);
        tagEl.checked = true;
        firstClick = false;
      }
      
      filterMarkers()
    });

    tagLbl.appendChild(tagEl);
    tagLbl.appendChild(tagSpan);

    filterEl.appendChild(tagLbl);
  });
  
  return locations;
}

