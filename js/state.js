function toggleState(){

  let body = document.body;
  let prevState = body.classList.split(" ");
  
  if(prevState.indexOf("state_panel_up") >= 0) return setState("state_panel_down");
  setState("state_panel_up");
    
}

function setState(state){
  
  /*
  
  if state has to do with panel, swap out panel
  if state has to do with info or list, s
  
  
  
  
  */
  
// .state_panel_up{}
// .state_panel_down{}
// .state_list{}
// .state_info{}

  let body = document.body;
  
  let prevState = body.classList.split(" ");
  
  body.classList = "";
  
  if(state == "state_list") document.querySelectorAll('.marker_active').forEach(el => el.classList.remove('marker_active'))
  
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