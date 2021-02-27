function toggleState() {
  let body = document.body;
  let prevStates = body.classList.split(" ");

  if (prevStates.indexOf("state_panel_up") >= 0)
    return setState("state_panel_down");
  setState("state_panel_up");
}

function setState(state) {
  let body = document.body;
  let prevStates = body.classList.split(" ");

  if (state.indexOf("panel") >= 0) {
    for (var i = 0; i < prevStates.length; i++) {
      if (prevStates[i].indexOf("panel") >= 0) {
        prevStates.splice(i, 1);
      }
    }

    let newStates = prevStates;
    newStates.push(state);
    return (body.className = newStates.join(" "));
  }

  if (state == "state_list")
    document
      .querySelectorAll(".marker_active")
      .forEach(el => el.classList.remove("marker_active"));

  for (var i = 0; i < prevStates.length; i++) {
    if (
      prevStates[i].indexOf("info") >= 0 ||
      prevStates[i].indexOf("list") >= 0
    ) {
      prevStates.splice(i, 1);
    }
  }

  let newStates = prevStates;
  newStates.push(state);
  body.className = newStates.join(" ");

  let mapCenter = map.getCenter();
  setTimeout(() => {
    console.log(mapCenter);
    map.setCenter(mapCenter);
  }, 100);
}
