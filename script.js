fetch('./character.json')
.then(function(response){
    return response.json();
})
.then(function(characters){
    console.log(characters);
    for(let i = 0; i < characters.length;i++){
        console.log(characters[i].name);
    }
})
.catch(function(error){
    console.log(error);
});



console.log("Hello world");