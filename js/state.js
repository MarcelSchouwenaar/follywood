function toggleState(){

  let body = document.body;
  let prevStates = body.classList.split(" ");
  
  if(prevStates.indexOf("state_panel_up") >= 0) return setState("state_panel_down");
  setState("state_panel_up");
    
}

function setState(state){
  
  let body = document.body;
  let prevStates = body.classList.split(" ");
      
  if(state.indexOf("panel") >= 0){
    prevState.forEach(prevState => {
      if(prevState.indexOf("panel") >= 0) delete prevState;
    });
    let newState = prevState;
    newStates.push(state);
    return body.className = newStates.join(" ");
  }
  
  if(state == "state_list") document.querySelectorAll('.marker_active').forEach(el => el.classList.remove('marker_active'))

 prevState.forEach(prevState => {
    if(prevState.indexOf("list") >= 0) delete prevState;
    if(prevState.indexOf("info") >= 0) delete prevState;
  });
  let newState = prevState;
  newStates.push(state);
  return body.className = newStates.join(" ");
  
  
  
  
// .state_panel_up{}
// .state_panel_down{}
// .state_list{}
// .state_info{}

  let body = document.body;
  
  let prevState = body.classList.split(" ");
  
  body.classList = "";
  
  
  if(state == "state_panel_up"){
  }
  
  
  
  
  body.className = state;


  
  
//         let mapCenter = map.getCenter();
        
//         setTimeout(() => {
//           console.log(mapCenter);
//           map.setCenter(mapCenter)
//         },100);
        
//         if(body.className == "state_panel_up") return body.className = "state_panel_down";
//         body.className = "state_panel_up";

  
}