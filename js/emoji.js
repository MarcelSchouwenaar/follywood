function findCommonTags(arr1, arr2) {
  return arr1.some(item => arr2.includes(item));
}

let markerIconDefault = "📍";

let markerIcons = {
  kunst: "📐",
  uitzicht: "🗼",
  tuin: "🦚",
  gebouw: "🎪",
  // pad: "🌲"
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
  uitkijk: {
    icon: "🗼",
    parent: "uitzicht"
  },
  panorama: {
    icon: "⛰",
    parent: "uitzicht"
  },
  panorama: {
    icon: "⛰",
    parent: "uitzicht"
  },
  uitzichtpunt: {
    icon: "⛰",
    parent: "uitzicht"
  },
  // kunst
  "land-art": {
    icon: "🗿",
    parent: "kunst"
  },
  landart: {
    icon: "🗿",
    parent: "kunst"
  },
  "abstracte-kunst": {
    icon: "📐",
    parent: "kunst"
  },
  "vos": {
    icon: "🦊",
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
    icon: "👴🏻",
    parent: "kunst"
  },
  schilderij: {
    icon: "🖼️",
    parent: "kunst"
  },
  kormeling: {
    icon: "🏠",
    parent: "kunst"
  },
  walking: {
    icon: "🚶‍♀️",
    parent: "kunst"
  },
  standing: {
    icon: "🧍🏼",
    parent: "kunst"
  },
  walvis: {
    icon: "🐋",
    parent: "kunst"
  },
  ballen: {
    icon: "🎱",
    parent: "kunst"
  },

  // tuin
  park: {
    icon: "🌳",
    parent: "tuin"
  },
  begraafplaats: {
    icon: "🎚️",
    parent: "tuin"
  },
  speeltuin: {
    icon: "🍄",
    parent: "tuin"
  },
  pad:{
    icon: "🌲",
    parent: "tuin"
  },
  flamingo:{
    icon: "🦩",
    parent: "tuin"
  },

  

  // pad
  bos: {
    icon: "🌲",
    //parent: "pad"
    parent: "tuin"
  },
  strand: {
    icon: "🏖",
    //parent: "pad"
    parent: "tuin"
  },
  fietspad: {
    icon: "🚲",
    //parent: "pad"
    parent: "tuin"
  },
  aligator: {
    icon: "🐊",
    //parent: "pad"
    parent: "tuin"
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
  tempel: {
    icon: "🏛️",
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
  fontein: {
    icon: "⛲",
    parent: "gebouw"
  },
  brug: {
    icon: "🧲",
    parent: "gebouw"
  },
  architectuur: {
    icon: "🏢",
    parent: "gebouw"
  },
  constructie: {
    icon: "🏗️",
    parent: "gebouw"
  },
  schwebebahn: {
    icon: "🚟",
    parent: "gebouw"
  },
  eurobrug: {
    icon: "💶",
    parent: "gebouw"
  },
  klokkentoren: {
    icon: "🔔",
    parent: "gebouw"
  }
};

// function getIconAndTag(tags) {
//   let newTags = tags;
//   let markerIcon = markerIconDefault;

//   // let _defaultTopLevelTags = ["kunst", "uitzicht", "tuin", "gebouw", "pad"];

//   let _defaultTopLevelTags = ["kunst", "uitzicht", "tuin", "gebouw"];


//   if (!findCommonTags(tags, _defaultTopLevelTags)) {   
//     let missingTag = "kunst";
//     tags.reverse().forEach(tag => {if(newMarkerIcons[tag] !== undefined) return newMarkerIcons[tag].parent});
//     newTags.push(missingTag);
//   }
 
//   tags.reverse().forEach(tag => {
//      if (markerIcons[tag]) markerIcon = markerIcons[tag];
//   });

//   tags.reverse().forEach(tag => {
//     if (newMarkerIcons[tag]){ 
//       markerIcon = newMarkerIcons[tag].icon;
//     }
//   });

//   return {
//     tags: newTags,
//     icon: markerIcon
//   };
// }
