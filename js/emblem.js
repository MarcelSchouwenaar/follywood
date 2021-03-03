function addEmblem() {
  return;
  let emblem = "https://cdn.glitch.com/35c0f702-4b7f-4512-89ca-8f32ca8189c1%2FFollywood_Title.png?v=1614795103374";

  let width = 3.2;
  let height = 2;
  let top = 53.5;
  let left = 2;
  
  let coordinates = [
    [left, top],
    [left+width, top],
    [left+width, top-height],
    [left, top-height]  
    
  ]
  
  try{
    map.addSource("emblem", {
      type: "image",
      url: emblem,
      coordinates: coordinates
    });

    map.addLayer({
      id: "overlay",
      source: "emblem",
      type: "raster"
    });
        
  }
  catch(error){
    console.log("adding Layer",error);
  }

}
