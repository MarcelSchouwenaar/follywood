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

const tagsystem = {
  "❤️": "❤️",
  Uitzicht: {
    tags: {
      Uitkijktorens: {
        uitkijktoren: "🗼"
      },
      Bergen: {
        berg: "⛰️"
      }
    },
    icon: "⛰"
  },
  Tuin: {
    tags: {
      Planten: {
        tuin: "🦚",
        kwekerij: "🛒"
      },
      Bomen: {
        boom: "🌳",
        arboretum: "🌳",
        pinetum: "🌲"
      },
      Stenen: {
        grot: "🕳️",
        rots: "🗿",
        steen: "🗿"
      },
      Vogels: {
        flamingo: "🦩",
        parkiet: "🦜",
        zwaan: "🦢"
      },
      Water: {
        fontein: "⛲",
        waterval: "🌊",
        vijver: "🦢"
      },
      icon: "🌳"
    }
  },
  Kunst: {
    tags: {
      "Land-Art": {
        landart: "🌍"
      },
      Sculpturen: {
        figuratief: "🧍",
        vos: "🦊",
        vogel: "🦅",
        schedel: "💀",
        ei: "🥚",
        abstract: "📐",
        kormeling: "🏠",
        conceptueel: "💡"
      },
      Monumenten: {
        monument: "🗽",
        begraafplaats: "🎚️"
      }
    },
    icon: "📐"
  },
  Bouwwerk: {
    tags: {
      Bruggen: {
        brug: "🧲",
        eurobrug: "💶"
      },
      Tempels: {
        tempel: "🏛️",
        kerk: "⛪",
        kapel: "💒"
      },
      Gebouwen: {
        toren: "🛢️",
        paviljoen: "🎪",
        kasteel: "🏰",
        glijbaan: "🎢",
        ruïne: "🏚️",
        huis: "🏠",
        architectuur: "🏢",
        folly: "🎪",
        speeltuin: "🍄",
        poort: "⛩️"
      },
      Mechanieken: {
        molen: "⚙️",
        radiotelescoop: "📡",
        strandbeest: "🦂",
        gradierwerk: "🧂",
        schwebebahn: "🚟"
      }
    },
    icon: "🏢"
  }
};

function findCommonTags(arr1, arr2) {
  return arr1.some(item => arr2.includes(item));
}

function createTagLookupArray() {
  //create the following format:
  /*
    tagLookupArray[schwebebahn] = {tags: ["Mechanieken","Bouwwerk"], icon: "🚟"}
    tagLookupArray[Mechanieken] = {tags: ["Bouwwerk"], icon: "🚟"}

  
  
  */
  let tagLookupArray = [];

  let toplevelTags = Object.entries(tagsystem);
  toplevel.forEach(([key, value]) => {
    console.log(key); // 'one'
    console.log(value); // 1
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
