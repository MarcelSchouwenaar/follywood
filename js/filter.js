function findCommonTags(arr1, arr2) { 
    return arr1.some(item => arr2.includes(item)) 
} 

function filterMarkers() {
  const filterEl = document.getElementById("filter");

  let selectedTags = filterEl.querySelectorAll("input:checked");
  let currentFilter = [];

  selectedTags.forEach(tagEl => {
    currentFilter.push(tagEl.value);
  });

  let allMarkers = document.querySelectorAll(".marker");

  allMarkers.forEach(marker => {
    const tags = marker.dataset.tags.split(" ");
    marker.style.visibility = "hidden";
    if(findCommonTags(tags, currentFilter)) marker.style.visibility = "visible";
      
  });
}

async function createTagList(locations) {
  //first we get all Tags
  let allTags = new Set(["kunst", "uitzicht", "tuin", "folly","pad"]);
  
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
    tagSpan.innerHTML = tag;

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
