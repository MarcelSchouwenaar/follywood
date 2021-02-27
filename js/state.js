function toggleState() {
  let body = document.body;
  let state = body.dataset.panel;
  body.dataset.panel = (state == "up") ? "down" : "up";
}

function setState(state) {
  let body = document.body;
  body.dataset.state = state;

  let mapCenter = map.getCenter();
  setTimeout(() => {
    console.log(mapCenter);
    map.setCenter(mapCenter);
  }, 100);
}
