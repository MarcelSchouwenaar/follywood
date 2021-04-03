let firstClick = true;
markerIconDefault = "📍";

function createTag(tag, level) {
  
  const filterEl = document.getElementById("filter");
 
  tag = tag.toLowerCase();

  let tagEl = document.createElement("input");
  let tagLbl = document.createElement("label");
  let tagSpan = document.createElement("span");

  tagEl.type = "checkbox";
  tagEl.name = tag;
  tagEl.value = tag.replace("-","").replace(" ","");
  tagEl.innerHTML = tag;
  tagEl.checked = true;

  tagLbl.for = tag;
  tagLbl.className = "tagLbl";

  tagSpan.className = "tag"; 
  tagSpan.classList.add("noselect");
  
  if(level == 1 && tag != "❤️") tagSpan.classList.add("tag-mobile");
  if(level == 2 && tag != "❤️") tagSpan.classList.add("tag-desktop");

  let markerIcon = emojis[tag] || markerIconDefault;

  tagSpan.innerHTML = tag;

  tagEl.addEventListener("click", e => {
    if (firstClick) {
      filterEl
        .querySelectorAll("input[type=checkbox]")
        .forEach(tag => (tag.checked = false));
      tagEl.checked = true;
      firstClick = false;
    }

    filterMarkers();
  });

  tagLbl.appendChild(tagEl);
  tagLbl.appendChild(tagSpan);

  filterEl.appendChild(tagLbl);
}

async function createTagList() {
  //first we get all Tags

  Object.entries(tags).forEach(tagObj => {
    let [tag, tagChildren] = tagObj;
    createTag(tag, 1);
    Object.keys(tagChildren).forEach(tagChild => createTag(tagChild, 2));


  });

  return locations;
}
