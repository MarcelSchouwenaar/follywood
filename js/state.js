function setState(state){
  
// .state_closed_info
// .state_open_info
  let body = document.querySelector("body");
  body.classList = "";
  body.className = state;
  
  if(state == "state_closed_info") document.querySelectorAll('.marker_active').forEach(el => el.classList.remove('marker_active'))


  
}