let emojis = {
	
	uitzicht: "🗼",
		
		uitkijktorens: "🗼",
			uitkijktoren: "🗼", //can't have duplicate entries
      uitkijkplatform: "🗼", //can't have duplicate entries
		
    bergen: "⛰️",
			berg: "⛰️",

	tuin: "🦚",

		planten: "🦚",
    japansetuin: "🌸",
			// tuin: "🦚", //can't have duplicate entries
			kwekerij: "🛒",
			
		bomen: "🌲",
			boom: "🌳",
			arboretum: "🌳",
			pinetum: "🌲",
		
		stenen: "🗿",
			grot: "🕳️",
			rots: "🗿",
			steen: "🗿",

		paden: "🛤️",
			pad: "🛤️",
		
		dieren: "🦜",
			flamingos: "🦩",
			parkieten: "🦜",
			zwanen: "🦢",
		
		water: "💧",
			fontein: "⛲",
			waterval: "🌊",
			vijver: "🦢",
	
	kunst : "📐",
		
		// "land-art": "🌍",
			landart: "🌍",
			land: "🌍",

		
		sculpturen: "🧍",
			figuratief: "🧍",
			vos: "🦊",
			vogel: "🦅",
			schedel: "💀",
			ei: "🥚",
  		bal: "🎱",
			vuur: "🔥",
      crash: "💥",
      tennis: "🎾",
      boeket: "💐",
      mier: "🐜",
      miereneter: "🐜",
			abstract: "📐",
			kinetisch: "🏁",
			strandbeest: "🦂",
			kormeling: "🏠",
			conceptueel: "💡",
      muurschildering: "🎨",
      kijker: "🔭",
	
		monumenten: "🗽",
			monument: "🗽",
      museum: "💈",
			begraafplaats: "🎚️",

	bouwwerk : "🧱",

		bruggen : "🧲",
			brug: "🧲",
			eurobrug: "💶",
	
		tempels: "",
			tempel: "🏛️",
			kerk: "⛪",
			kapel: "💒",

		gebouwen : "🧱",
			toren: "🛢️",
			paviljoen: "🎪",
			kasteel: "🏰",
			glijbaan: "🎢",
			ruïne: "🏚️",
			huis: "🏠",
			architectuur: "🏢",
			folly: "🎪",
			speeltuin: "🍄",
			poort: "⛩️",

		mechanieken: "⚙️",
			molen: "⚙️",
			radiotelescoop: "📡",
			gradierwerk: "🧂",
			schwebebahn: "🚟"
};

let tags = {};

tags["❤️"] = "";

tags.uitzicht = {
	uitkijktoren	: ["uitkijktoren"],
	bergen 			  : ["berg"]
}

tags.tuin = {
	planten			  : ["tuin","kwekerij"],
	bomen			    : ["boom","arboretum", "pinetum"],
	stenen			  : ["grot", "rots", "steen"],
	vogels			  : ["flamingo", "parkiet", "zwaan"],
	water			    : ["fontein", "waterval", "vijver"]
}

tags.kunst = {
	landart		    : ["landart","land-art"],
	sculpturen		: ["figuratief", "vos", "vogel", "schedel", "ei", "abstract", "kormeling", "conceptueel"],
	monumenten		: ["monument", "begraafplaats"]
}

tags.bouwwerk = {
	bruggen			  : ["brug", "eurobrug"],
	tempels			  : ["tempel","kerk","kapel"],
	gebouwen		  : ["toren","paviljoen","kasteel","glijbaan","ruïne","huis","architectuur","folly","speeltuin","poort"],
	mechanieken		: ["molen","radiotelescoop","strandbeest","gradierwerk","schwebebahn"]
}

let tagLookup = invertTags();

function findCommonTags(arr1, arr2) {
  return arr1.some(item => arr2.includes(item));
}

function invertTags() {

  let tagLookup = {};

  let tagGrandparents = Object.entries(tags);
  
  tagGrandparents.forEach(([tagGrandparent, tagParents]) => {
    
    tagLookup[tagGrandparent] = [];
   
    Object.entries(tagParents).forEach(([tagParent,tagChildren]) => {
      
      tagLookup[tagParent] = [tagGrandparent];

      tagChildren.forEach(tagChild =>{
        tagLookup[tagChild] = [tagParent, tagGrandparent];
      })
    });
    
    
  });
  
  return tagLookup;
  
}

function getIconAndTag(_tags) {
  
  
  let markerIcon = "";
  let newTags = [];
  
  _tags.forEach(tag => {
    
    tag = tag.replace("-","").replace(" ","").toLowerCase();
    
    console.log(tag, tagLookup[tag]);

    newTags.push(tag);
    newTags.concat(tagLookup[tag]);
    
    if(markerIcon == ""){
      if(emojis[tag]) markerIcon = emojis[tag];
    }
  })
  
  if(markerIcon == "") markerIcon = "🎪";

  console.log(_tags, "became",{
    tags: newTags,
    icon: markerIcon
  });
  
  return {
    tags: newTags,
    icon: markerIcon
  };
}
