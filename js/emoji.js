function findCommonTags(arr1, arr2) { 
    return arr1.some(item => arr2.includes(item)) 
} 


let markerIconDefault = "📍";

let markerIcons = {
  kunst: "🗿",
  uitzicht: "🗼",
  tuin: "🌿",
  gebouw: "🎪",
  pad: "🌲"
};

let markerIconsTags = Object.entries(markerIcons).map(_ => _[0]);

let newMarkerIcons = {
  uitzicht: {
    uitkijktoren: "🗼",
    uitkijkpunt: "⛰️"
  },
  kunst: {
    "land-art": "🪨",
    landart: "🪨",
    "abstracte-kunst": "📐",
    abstract: "📐",
    monument: "🗽",
    geschiedenis: "🗿"
  },
  tuin: {
    tuin: "🌷",
    park: "🌳"
  },
  pad: {
    bos: "",
    strand: "",
    fietspad: ""
  },
  gebouw: {
    kasteel: "🏰",
    kerk: "⛪",
    folly: "🎪",
    water: "⛲",
    speeltuin: "🍄",
    brug: "🩹",
    architectuur: "🏢"
  }
};

function getIconAndTag(tags){
  //first check if tag is in newMarkerIcons, return icon
  
  if(findCommonTags(tags, markerIconsTags)){
    
  }
  
  
  //returns completed list of tags and icon.
}
