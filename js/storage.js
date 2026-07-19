function saveData(name,value){

localStorage.setItem(
name,
JSON.stringify(value)
);

}



function loadData(name){

let data =
localStorage.getItem(name);


if(data){

return JSON.parse(data);

}


return null;

}
