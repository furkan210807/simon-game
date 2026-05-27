let gameSeq = [];
let userSeq = [];
let btns = ["yellow","red","purple","green"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress",function (){
    if (started == false){
        console.log("Game is Started");
        started = true;
        levelup();
    }
});
function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },300)

}
function levelup(){
    level++;
    if (h2) h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * btns.length);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`)
    console.log(randIdx);
    console.log(randColor);
    console.log(randBtn);
    if (randBtn) {
        btnFlash(randBtn);
    } else {
        console.warn("Button not found for color:", randColor);
    }
}