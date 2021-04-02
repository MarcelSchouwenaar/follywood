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
	"land-art"		: ["landart"],
	sculpturen		: ["figuratief", "vos", "vogel", "schedel", "ei", "abstract", "kormeling", "conceptueel"],
	monumenten		: ["monument", "begraafplaats"]
}

tags.bouwwerk = {
	bruggen			  : ["brug", "eurobrug"],
	tempels			  : ["tempel","kerk","kapel"],
	gebouwen		  : ["toren","paviljoen","kasteel","glijbaan","ruïne","huis","architectuur","folly","speeltuin","poort"],
	mechanieken		: ["molen","radiotelescoop","strandbeest","gradierwerk","schwebebahn"]
}

function findCommonTags(arr1, arr2) {
  return arr1.some(item => arr2.includes(item));
}

function invertTags() {

  let tagLookupArray = [];

  let grandparents = Object.entries(tags);
  
  grandparents.forEach(([grandparent, parents]) => {
    
    let _parents = Object.entries(parents);
    tagLooupArray[parent] = [grandparent];
    
    _parents.forEach(([parent,children]) => {
      
    });
    
    
  });
  
}

function getIconAndTag(tags) {
  let markerIcon = "🎪";
  let newTags = ["kunst", "molen"];

  return {
    tags: newTags,
    icon: markerIcon
  };
}
