function addEmblem(){
  
  let emblem = 'https://cdn.glitch.com/35c0f702-4b7f-4512-89ca-8f32ca8189c1%2Fembleem.png?v=1614415185022';

  map.addSource("emblem", {
      type: "image",
      url: emblem,
      coordinates: [
          [52.7, 3.9],
          [52.7, 4.2],
          [52.5, 4.2],
          [52.5, 3.9]             
      ],
  });

  map.addLayer({
    "id": "overlay",
    "source": "emblem",
    "type": "raster",
    "paint": {
      "raster-opacity": 0.85
    }
  })
  
}