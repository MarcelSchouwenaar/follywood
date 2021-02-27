function setState(state){
  
  
// .state_panel_up{}
// .state_panel_down{}
// .state_list{}
// .state_info{}

  let body = document.body;
  
  body.classList = "";
  body.className = state;
  
  if(state == "state_closed_info") document.querySelectorAll('.marker_active').forEach(el => el.classList.remove('marker_active'))


  
}