const text = document.getElementById("text");

const messages = [
    "...Finally.",
    "Someone opened me.",
    "I've been waiting.",
    "Perhaps...",
    "I've been waiting for you."
];

let current = 0;

function nextMessage(){

    text.style.opacity = 0;

    setTimeout(()=>{

        text.innerText = messages[current];

        text.style.opacity = 1;

        current++;

        if(current < messages.length){

            setTimeout(nextMessage,2200);

        }

    },500);

}

window.onload=()=>{

    setTimeout(nextMessage,1000);

}

document
.getElementById("startButton")
.addEventListener("click",()=>{

    window.location.href="/book";

});