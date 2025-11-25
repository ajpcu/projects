const train = document.getElementById("t");
const btn = document.getElementById("btn");
const res = document.getElementById("r");
let currentPos = 0;

function moveRight(){
    train.style.animation = `moveRight 4s ease-in-out`;
    res.innerText = "Reset";
}

function reset(){
    train.style.marginLeft = `-100vw`;
    train.style.animation = "";
    res.innerText = "Press the choo choo button";
}
