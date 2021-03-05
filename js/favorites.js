let localStorage = window.localStorage;

localStorage.prototype.setObject = function(key, value) {
    this.setItem(key, JSON.stringify(value));
}

localStorage.prototype.getObject = function(key) {
    return JSON.parse(this.getItem(key));
}

const FAVORITES_STORE = "favorites_store";
const STATUS = "favorites_store";


let favorites = {
  locations: function(){
    return localStorage.getObject(FAVORITES_STORE);
  },
  save: function(){
    localStorage.setObject(FAVORITES_STORE,this.locations);
  },
  add: function(id){
    this.locations.push({
      location: id,
      status: 
    })
  },
  remove: function(id){
    
  },
  toggleStatus: function(id){
    
  }
  
}



// // Put the object into storage
// localStorage.setItem('testObject', JSON.stringify(testObject));

// // Retrieve the object from storage
// var retrievedObject = localStorage.getItem('testObject');

// console.log('retrievedObject: ', JSON.parse(retrievedObject));



//