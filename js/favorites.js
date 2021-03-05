let localStorage = window.localStorage;

localStorage.prototype.setObject = function(key, value) {
    this.setItem(key, JSON.stringify(value));
}

localStorage.prototype.getObject = function(key) {
    return JSON.parse(this.getItem(key));
}

const FAVORITES_STORE = "favorites_store";
const STATUS_NEW = "status_new";
const STATUS_DONE = "status_done";


let favorites = {
  el: document.getElementById("favorites"),
  locations: function(){
    if(!localStorage.getObject(FAVORITES_STORE)) return [];
    return localStorage.getObject(FAVORITES_STORE);
  },
  save: function(){
    localStorage.setObject(FAVORITES_STORE,this.locations);
  },
  get: function(){
    return this.locations();    
  },
  add: function(id){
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
  render: function(){
    this.el.innerHTML = `
      <ul>
        ${this.locations().map(loc => { 
            return `<li>${ loc.id }</li>`
        }).join("")}
      </ul>`;
  }
  
}

