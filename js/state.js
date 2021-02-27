function togglePanel() {
  let body = document.body;
  let panel = document.getElementById("panel");
  let state = body.dataset.panel;
  body.dataset.panel = (state == "up") ? "down" : "up";
  panel.scrollTop = 0;
  
  let mapCenter = map.getCenter();
  setTimeout(() => {
    console.log("recenter",mapCenter);
     map.setCenter(mapCenter);
  }, 1500);

}

function setState(state) {
  
  let body = document.body;
  let panel = document.getElementById("panel");

  body.dataset.state = state;
  panel.scrollTop = 0;
  
  if(state == "list") document.querySelectorAll(".marker_active").forEach(marker => marker.classList.remove("marker_active"));

}
