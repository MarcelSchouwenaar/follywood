let localStorage = window.localStorage;
let favorites = function(){
  
  
  
  this.get = function(){
    return JSON.parse(localStorage.getItem("favorites"));
  }
  this.save = function(){
    
  }
  this.add = function(id){
    
  }
  this.remove = function(id){
    
  } 
  
}



// // Put the object into storage
// localStorage.setItem('testObject', JSON.stringify(testObject));

// // Retrieve the object from storage
// var retrievedObject = localStorage.getItem('testObject');

// console.log('retrievedObject: ', JSON.parse(retrievedObject));



//