const FAVORITES_STORE = "favorites_store";
const STATUS_NEW = "status_new";
const STATUS_DONE = "status_done";

let favorites = {
  localStorage: window.localStorage,
  setObject: function(key, value){
     this.localStorage.setItem(key, JSON.stringify(value));
  },
  getObject: function(key){
    try{  
      console.log("in store: ",this.localStorage.getItem(key), typeof this.localStorage.getItem(key));
      let store = (this.localStorage.getItem(key) !== "undefined") ? this.localStorage.getItem(key) : "[]";
      return JSON.parse(store);
    } 
    catch(err){ alert(err) };
  },
  locations: function(){
    if(!this.getObject(FAVORITES_STORE)) return [];
    return this.getObject(FAVORITES_STORE);
  },
  save: function(){
    this.setObject(FAVORITES_STORE,this.locations);
  },
  get: function(){
    return this.locations();    
  },
  add: function(id){
    console.log()
    this.locations().push({
      location: id,
      status: STATUS_NEW
    });
    this.save();
    this.render();
  },
  remove: function(id){
    this.save();
    this.render();
  },
  toggleStatus: function(id){
    let location = this.locations().find(loc => loc.id == id);
    location.status = (location.status == STATUS_NEW) ? STATUS_DONE : STATUS_NEW;
    this.save();
    this.render();
  },
  render: function() {
    const _locations = this.locations();
    const el = document.getElementById("favorites");
    
    el.innerHTML = `
      <ul>
        ${_locations.map(loc => { 
            return `<li>${ loc.id }</li>`
        }).join("")}
      </ul>`;
  }
  
}

