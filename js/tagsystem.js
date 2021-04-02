const tagsystem = {
  "❤️" : "❤️",
	"Uitzicht" :
	{
		"Uitkijktorens"	: {
			"uitkijktoren":	"🗼"
		},
		"Bergen" : { 	
			"berg":	"⛰️"
		}
	},
	"Tuin"	:
	{
		"Planten" : {
			"tuin":	"🦚",
			"kwekerij":	"🛒"
		},
		"Bomen"	: {
			"boom":	"🌳",
			"arboretum":	"🌳",
			"pinetum":	"🌲"
		},
		"Stenen" : {
			"grot":	"🕳️",
			"rots":	"🗿",
			"steen": "🗿"
		},
		"Vogels" : {
			"flamingo":	"🦩",
      "parkiet": "🦜",
			"zwaan":	"🦢"
		},
		"Water" :	{
			"fontein":	"⛲",
			"waterval":	"🌊",
			"vijver":	"🦢"
		}
	},
	"Kunst" :
	{
		"Land-Art"	: {
			"landart":	"🌍"
		},
		"Sculpturen" :	{
			"figuratief":	"🧍",
      "vos":	"🦊",
      "vogel":	"🦅",
      "schedel":	"💀",
      "ei":	"🥚",
			"abstract":	"📐",
			"kormeling":	"🏠",
			"conceptueel":	"💡"
		},
		"Monumenten" : {
			"monument":	"🗽",
			"begraafplaats": "🎚️"
		}
	},	
	"Bouwwerk" :
	{
		"Bruggen" :	{
			"brug":	"🧲",
      "eurobrug": "💶"
		},
		"Tempels" : {
			"tempel":	"🏛️",
			"kerk":	"⛪",
			"kapel":	"💒"
		},
		"Gebouwen"	:{
			"toren":	"🛢️",
			"paviljoen":	"🎪",
			"kasteel":	"🏰",
			"glijbaan":	"🎢",
			"ruïne":	"🏚️",
			"huis":	"🏠",
      "architectuur": "🏢",
      "folly": "🎪",
      "speeltuin": "🍄",
      "poort": "⛩️"
		},
		"Mechanieken" :{
			"molen":	"⚙️",
			"radiotelescoop":	"📡",
			"strandbeest":	"🦂",
			"gradierwerk":	"🧂",
			"schwebebahn":	"🚟"
		}
	}            
};

function findCommonTags(arr1, arr2) {
  return arr1.some(item => arr2.includes(item));
}

function invertTagSystem(){
  
  //create the following format:
  
  
  
}


function getIconAndTag(tags) {
  
  let markerIcon = "🎪";
  let newTags = ["Kunst","molen"];
  
  
  return {
    tags: newTags,
    icon: markerIcon
  }; 
  
}