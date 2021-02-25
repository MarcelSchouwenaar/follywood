async function createGallery(map){
  
  map.on("MapBoxZoomEvent",e => {
    console.log(e);
  })
  map.on("MapTouchEvent",e => {
    console.log(e);
  }) 
  map.on("MapTouchEvent",e => {
    console.log(e);
  })
}
