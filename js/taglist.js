async function createTagList() {
  //first we get all Tags
  
  const filterEl = document.getElementById("filter");

  // locations.data.features.forEach(function(_location) {
  //   _location.properties.tags.forEach(allTags.add, allTags);
  // });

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
    
    let markerIcon = markerIcons[tag] || markerIconDefault;
    
    tagSpan.innerHTML = markerIcon + " " + tag;

    tagEl.addEventListener("click", filterMarkers);

    tagLbl.appendChild(tagEl);
    tagLbl.appendChild(tagSpan);

    filterEl.appendChild(tagLbl);
  });
  
// const selectAll = document.getElementById("selectAll");
//   selectAll.addEventListener("click",e => {
//       filterEl.querySelectorAll("input[type=checkbox]").forEach(el => el.checked = true);
//       filterMarkers();
//   })
//   const deSelectAll = document.getElementById("deSelectAll");
//     deSelectAll.addEventListener("click",e => {
//       filterEl.querySelectorAll("input[type=checkbox]").forEach(el => el.checked = false);
//       filterMarkers();

//   })
  
    

  return locations;
}

