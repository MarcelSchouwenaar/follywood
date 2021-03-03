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


let newMarkerIcons = {
    // uitzicht
    uitkijktoren: {
      icon: "🗼",
      parent: "uitzicht"
    },
    uitkijkpunt: {
      icon: "⛰",
      parent: "uitzicht"
    },
  // kunst
    "land-art": {
      icon: "🪨",
      parent: "kunst"
    },
    landart: {
      icon: "🪨",
      parent: "kunst"
    },
    "abstracte-kunst": {
      icon: "📐",
      parent: "kunst"
    },
    abstract: {
      icon: "📐",
      parent: "kunst"
    },
    monument: {
      icon: "🗽",
      parent: "kunst"
    },
    geschiedenis: {
      icon: "🗿",
      parent: "kunst"
    },

    // tuin
    tuin: {
      icon: "🌷",
      parent: "tuin"
    },
    park: {
      icon: "🌳",
      parent: "tuin"
    },

    // pad
    bos: {
      icon: "🏞",
      parent: "pad"
    },
    strand: {
      icon: "🏖",
      parent: "pad"
    },
    fietspad: {
      icon: "🚲",
      parent: "pad"
    },

    // gebouw
    kasteel: {
      icon: "🏰",
      parent: "gebouw"
    },
    kerk: {
      icon: "⛪",
      parent: "gebouw"
    },
    folly: {
      icon: "🎪",
      parent: "gebouw"
    },
    water: {
      icon: "⛲",
      parent: "gebouw"
    },
    speeltuin: {
      icon: "🍄",
      parent: "gebouw"
    },
    brug: {
      icon: "🩹",
      parent: "gebouw"
    },
    architectuur: {
      icon: "🏢",
      parent: "gebouw"
    }
  
};


function getIconAndTag(tags){
  //first check if tag is in newMarkerIcons, return icon
  
  if(!findCommonTags(tags, markerIconsTags)){
    //no top level tag found, so we'll add that one.
  }
  
  
  //returns completed list of tags and icon.
}
