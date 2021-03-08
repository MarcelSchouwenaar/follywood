function findCommonTags(arr1, arr2) {
  return arr1.some(item => arr2.includes(item));
}

let markerIconDefault = "📍";

let markerIcons = {
  kunst: "📐",
  uitzicht: "🗼",
  tuin: "🌷",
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
  abstract: {
    icon: "📐",
    parent: "kunst"
  },
  monument: {
    icon: "🗽",
    parent: "kunst"
  },
  geschiedenis: {
    icon: "⛲️",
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

  // tuin
  tuin: {
    icon: "🌷",
    parent: "tuin"
  },
  park: {
    icon: "🌳",
    parent: "tuin"
  },
  begraafplaats: {
    icon: "⚰️",
    parent: "tuin"
  },
  speeltuin: {
    icon: "🍄",
    parent: "tuin"
  },

  // pad
  bos: {
    icon: "🌲",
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

function getIconAndTag(tags) {
  let newTags = tags;
  let markerIcon = markerIconDefault;
  let r = (Math.random()*1000).toFixed(2)



  let _defaultTopLevelTags = ["kunst", "uitzicht", "tuin", "gebouw", "pad"];

  if (!findCommonTags(tags, _defaultTopLevelTags)) {
    //no top level tag found, so we'll add that one.
   
    // let missingTag = tags.find(tag => {
    //   if(tag == "uitkijk") console.log("uitkijk:",r,newMarkerIcons[tag]);
    //   return newMarkerIcons[tag] !== undefined;
    // });
    let missingTag = "pad";
    tags.reverse().forEach(tag => {if(newMarkerIcons[tag] !== undefined) return newMarkerIcons[tag].parent});
    newTags.push(missingTag);
    
  }
 
  tags.reverse().forEach(tag => {
     if (markerIcons[tag]) markerIcon = markerIcons[tag];
  });

  tags.reverse().forEach(tag => {
    if (newMarkerIcons[tag]){ 
      // if(tag == "uitkijk") console.log("uitkijk:",r,newMarkerIcons[tag].icon)
      // console.log("new marker icon:",newMarkerIcons[tag].icon);
      markerIcon = newMarkerIcons[tag].icon;
    }
  });

  return {
    tags: newTags,
    icon: markerIcon
  };
}
