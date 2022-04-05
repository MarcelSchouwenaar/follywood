let emojis = {
	
	uitzicht: "🗼",
		
		uitkijktorens: "🗼",
			uitkijktoren: "🗼", //can't have duplicate entries
      uitkijkplatform: "🗼", //can't have duplicate entries
      masker: "👺", //can't have duplicate entries
		
    bergen: "⛰️",
			berg: "⛰️",

	tuin: "🦚",

    tuinen: "🦚",
      japansetuin: "🌸",
      kwekerij: "🛒",
			arboretum: "🌳",
			pinetum: "🌲",
      bomen: "🌳",
  		begraafplaats: "🎚️",
			speeltuin: "🍄",
      natuurspeeltuin: "🐊",
      alligator: "🐊",

    natuur: "🌿",
      strand: "🏖️",
      bos: "🌲",
      hei: "🌱",
      griend: "🎋",
			pad: "🛤️",
		  water: "💧",

		dieren: "🦜",
			flamingos: "🦩",
			parkieten: "🦜",
			bruinvissen: "🐬",
			zeehonden: "🦭",
			zeearenden: "🦅",
			honden: "🐕",
			zwanen: "🦢",
			eenden: "🦆",
      schapen: "🐑",
      wolven: "🐺",
      nachtzwaluwen: "🐦",
      kippen: "🐓",
      motocross:"🏍️",

	kunst : "📐",
		
		// "land-art": "🗿",
			landart: "🗿",
			land: "🗿",
			grot: "🕳️",
			rots: "🗿",
			steen: "🗿",
			kunstberg: "🗿",
			waterval: "🌊",  
  	  vijver: "🦆",
      cortenstaal: "🟫",

		sculpturen: "🧍",
			figuratief: "🧍",
			conceptueel: "💡",
			abstract: "📐",
			kinetisch: "🏁",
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
      aardvarken: "🐖",
      olifanten: "🐘",
			strandbeest: "🦂",
			kormeling: "🏠",
      muurschildering: "🎨",
      kijker: "🔭",
			fontein: "⛲",
			monument: "🗽",
      standing: "🧍",
      walking: "🚶‍♀️",
      walvis: "🐋",
      kabel: "🔌",
      fiets: "🚲",
      telefoon: "☎️",
      paard: "🐎",
      mossel: "🦪",
      blob: "🦠",
      shelter: "⚱️",
      baksteen: "🧱",
      sculptuur: "🗿",  
      schaar: "✂️",  
      vuurtoren: "🕯️", 
      giraffe: "🦒",
  	  fontein: "⛲",  
      zwembad: "🩲",
      leeuw: "🦁",
      woorden: "🔤",
      vlam:"🔥",
      baksteen:"🧱",
      beer:"🧸",
      torii:"⛩️",
      tomaat:"🍅",
      politieman:"👮🏻‍♂️",
      kikker:"🐸",
      
		museum: "🏛️",
    schilderij: "🖼️",

	bouwwerk : "🧱",

		  bruggen: "🧲",
			brug: "🧲",
			eurobrug: "💶",
	
			tempel: "🏛️",
			kerk: "💒",
			kapel: "💒",

		  gebouw : "🧱",
			toren: "💈",
			paviljoen: "🎪",
			kasteel: "🏰",
			glijbaan: "🎢",
			ruïne: "🏚️",
			huis: "🏠",
			architectuur: "🏢",
			constructie: "🏗️",
      muur: "🧱",
			folly: "🎪",
			poort: "⛩️", 
			molen: "⚙️",
			radiotelescoop: "📡",
			gradierwerk: "🧂",
			schwebebahn: "🚟",
  	  bushalte: "🚏"
};

let tags = {};

tags["❤️"] = "";

tags.uitzicht = {
	uitkijktorens	: ["uitkijktoren","uitkijkplatform"],
	bergen 		: ["berg"]
}

tags.tuin = {
	tuinen		: ["tuin","japansetuin","arboretum","pinetum","kwekerij","begraafplaats","speeltuin","natuurspeeltuin","alligator"],
	natuur		: ["strand","bos","hei","griend","water","vijver","pad"],
	dieren		: ["flamingos","parkieten","bruinvissen","zeehonden","honden","zeearenden","zwanen","eenden","schapen","wolven","nachtzwaluwen","kippen","motocross"]
}

tags.kunst = {
	landart		: ["landart","land-art","grot","rots","steen","kunstberg","waterval","schilderij","cortenstaal"],
	sculpturen	: ["sculptuur", "figuratief","abstract","kinetisch","conceptueel","monument","museum","vos","aardvarken","kabel","vogel","schedel","ei","bal","vuur","olifanten","crash","tennis","boeket","strandbeest","walvis","standing","walking","miereneter","kormeling", "kijker","muurschildering","fiets","telefoon","paard","mossel","shelter","blob","baksteen","schaar","vuurtoren","giraffe","fontein","zwembad","leeuw", "woorden", "vlam", "baksteen", "beer", "torii", "tomaat", "politieman", "kikker"]
}

tags.bouwwerk = {
	bruggen		: ["brug", "eurobrug"],
	gebouwen	: ["tempel","kerk","kapel","toren","paviljoen","kasteel","glijbaan","ruïne","huis","architectuur","constructie","muur","folly","speeltuin","poort","molen","radiotelescoop","gradierwerk","schwebebahn","bushalte"]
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
   
    newTags.push(tag); 
    newTags = newTags.concat(tagLookup[tag]);
        
    // if(markerIcon == ""){
    if(emojis[tag]) markerIcon = emojis[tag];
    // }
  })
  
  let newTagsUnique = [... new Set(newTags)]; 
  newTagsUnique = newTagsUnique.filter(tag => !!tag);
  
  newTagsUnique.forEach(tag => {
    if(emojis[tag] && markerIcon == "") markerIcon = emojis[tag];
  })
  if(markerIcon == "") markerIcon = "🎪";


  
  return {
    tags: newTagsUnique,
    icon: markerIcon
  };
}
