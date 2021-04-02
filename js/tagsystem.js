let emojis = {
	
	uitzicht: "🗼",
		
		uitkijktoren: "🗼",
			uitkijktoren: "🗼", //can't have duplicate entries
		
    bergen: "⛰️",
			berg: "⛰️",

	tuin: "🦚",

		planten: "🌳",
			// tuin: "🦚", //can't have duplicate entries
			kwekerij: "🛒",
			
		bomen: "🌲",
			boom: "🌳",
			arboretum: "🌳",
			pinetum: "🌲",
		
		stenen: "🪨",
			grot: "🕳️",
			rots: "🗿",
			steen: "🗿",
		
		vogels: "🦜",
			flamingo: "🦩",
			parkiet: "🦜",
			zwaan: "🦢",
		
		water: "💧",
			fontein: "⛲",
			waterval: "🌊",
			vijver: "🦢",
	
	kunst : "📐",
		
		"land-art": "🌍",
			landart: "🌍",
			land: "🌍",

		
		sculpturen: "🧍",
			figuratief: "🧍",
			vos: "🦊",
			vogel: "🦅",
			schedel: "💀",
			ei: "🥚",
			abstract: "📐",
			kormeling: "🏠",
			conceptueel: "💡",
	
		monumenten: "🗽",
			monument: "🗽",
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
			strandbeest: "🦂",
			gradierwerk: "🧂",
			schwebebahn: "🚟"
};

let tags = {};

tags["❤️"] = "";

tags.uitzicht = {
	uitkijktorens	: ["uitkijktoren"],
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
	"land-art"		: ["landart","land"],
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

function getIconAndTag(tags) {
  

  
  let markerIcon = "";
  let newTags = [];
  
  tags.forEach(tag => {
    console.log(tag, tagLookup[tag]);

    newTags.push(tag);
    newTags.concat(tagLookup[tag]);
    
    if(markerIcon == ""){
      if(emojis[tag]) markerIcon = emojis[tag];
    }
  })
  
  if(markerIcon == "") markerIcon = "🎪";

  return {
    tags: newTags,
    icon: markerIcon
  };
}
