let firstClick = true;

async function createTagList() {
  //first we get all Tags
  
  const filterEl = document.getElementById("filter");

  defaultTopLevelTags.forEach((tag, key, allTags) => {
    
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
  
  
//     let favBtn = document.createElement("span");

//     favBtn.className = "favBtn";
//     favBtn.innerHTML = "❤️";
//     favBtn.checked = true;
  
//     filterEl.append(favBtn);

  return locations;
}

