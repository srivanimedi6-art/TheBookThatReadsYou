const bookText = document.getElementById("bookText");
const choices = document.getElementById("choices");

const intro = [
    "Finally... I've been waiting for you.",
    "Not everyone finds this book.",
    "Some search for it their whole life.",
    "Others open it by accident.",
    "But now that you're here...",
    "The book has already begun reading you."
];

let current = 0;

function showIntro() {

    if (current >= intro.length) {
        firstQuestion();
        return;
    }

    bookText.style.opacity = "0";

    setTimeout(() => {

        bookText.classList.remove("fadeText");

bookText.innerText = intro[current];

bookText.classList.add("fadeText");

        bookText.style.opacity = "1";

        current++;

        setTimeout(showIntro, 2200);

    }, 500);

}

function firstQuestion() {

    bookText.innerHTML =
        "What kind of story are you hoping to find today?";

    choices.innerHTML = `
        <button class="choice" onclick="chooseStory('peace')">
            🌲 Peace, even if it's quiet.
        </button>

        <br><br>

        <button class="choice" onclick="chooseStory('adventure')">
            🌊 Surprise me.
        </button>

        <br><br>

        <button class="choice" onclick="chooseStory('mystery')">
            🌌 I don't know... maybe you do.
        </button>
    `;
}

function chooseStory(type) {

    localStorage.setItem("story_type", type);

    choices.innerHTML = "";

    bookText.innerHTML = "Interesting...";

    setTimeout(() => {
        bookText.innerHTML = "Before I write your story...";
    }, 2000);

    setTimeout(() => {
        bookText.innerHTML = "I need to borrow one memory from you.";
    }, 4500);

    setTimeout(() => {
        momentOne();
    }, 7000);

}

function momentOne() {

    bookText.innerHTML =
        "Imagine you're walking alone on a quiet evening...";

    setTimeout(() => {
        bookText.innerHTML = "You find an old wooden bench.";
    }, 2500);

    setTimeout(() => {
        bookText.innerHTML = "Someone has left something on it.";
    }, 5000);

    setTimeout(() => {

        bookText.innerHTML = "What do you hope it is?";

        choices.innerHTML = `
            <button class="choice" onclick="memoryChoice('letter')">
                💌 A handwritten letter
            </button>

            <br><br>

            <button class="choice" onclick="memoryChoice('camera')">
                📷 An old camera
            </button>

            <br><br>

            <button class="choice" onclick="memoryChoice('key')">
                🗝️ A mysterious key
            </button>
        `;

    }, 7500);

}

function memoryChoice(item) {

    localStorage.setItem("memory_one", item);

    choices.innerHTML = "";

    if(item === "letter"){

        bookText.innerHTML =
        "A letter...";

        setTimeout(()=>{
            bookText.innerHTML =
            "Some words wait years before finding the right person.";
        },2500);

    }

    else if(item === "camera"){

        bookText.innerHTML =
        "A camera...";

        setTimeout(()=>{
            bookText.innerHTML =
            "Interesting... You don't collect moments. You protect them.";
        },2500);

    }

    else{

        bookText.innerHTML =
        "A key...";

        setTimeout(()=>{
            bookText.innerHTML =
            "Keys are never about locks. They're about doors we aren't ready to open.";
        },2500);

    }

    setTimeout(()=>{

        chapterTwo();

    },6000);

}
function chapterTwo(){

    bookText.innerHTML =
    "One last thing...";

    setTimeout(()=>{

        bookText.innerHTML =
        "When life becomes difficult...";

    },2500);

    setTimeout(()=>{

        bookText.innerHTML =
        "What do you usually do first?";

        choices.innerHTML = `

        <button class="choice"
        onclick="lifeChoice('alone')">

        🌙 I stay alone.

        </button>

        <br><br>

        <button class="choice"
        onclick="lifeChoice('music')">

        🎵 I listen to music.

        </button>

        <br><br>

        <button class="choice"
        onclick="lifeChoice('talk')">

        💬 I talk to someone.

        </button>

        `;

    },5000);

}

function lifeChoice(answer){

    localStorage.setItem("life_choice",answer);

    choices.innerHTML = "";

    let memory = localStorage.getItem("memory_one");

    if(answer==="alone"){

        bookText.innerHTML =
        "Silence can heal... but it can also hide pain.";

    }

    else if(answer==="music"){

        bookText.innerHTML =
        "Music has a strange way of understanding what words cannot.";

    }

    else{

        bookText.innerHTML =
        "The strongest people know when to share their heart.";

    }

    setTimeout(()=>{

        if(memory==="letter"){

            bookText.innerHTML =
            "Earlier... you chose the letter instead of everything else.";

        }

        else if(memory==="camera"){

            bookText.innerHTML =
            "Earlier... your eyes stopped at the old camera.";

        }

        else{

            bookText.innerHTML =
            "Earlier... something about that mysterious key caught your attention.";

        }

    },3500);

    setTimeout(()=>{

    bookText.innerHTML =
    "Interesting... I don't think that was an accident.";

},6500);

setTimeout(()=>{

    hiddenHabit();

},9000);

}
function hiddenHabit(){

    bookText.innerHTML =
    "May I ask something a little strange?";

    choices.innerHTML = "";

    setTimeout(()=>{

        bookText.innerHTML =
        "When you're completely alone...";

    },2500);

    setTimeout(()=>{

        bookText.innerHTML =
        "Which of these sounds most like you?";

        choices.innerHTML = `

        <button class="choice"
        onclick="habitChoice('window')">

        🌧️ I quietly look out of a window.

        </button>

        <br><br>

        <button class="choice"
        onclick="habitChoice('walk')">

        🚶 I keep walking without any destination.

        </button>

        <br><br>

        <button class="choice"
        onclick="habitChoice('dream')">

        ☁️ I get lost inside my own thoughts.

        </button>

        `;

    },5000);

}

function habitChoice(choice){

    localStorage.setItem("hidden_habit", choice);

    choices.innerHTML = "";

    if(choice==="window"){

        bookText.innerHTML =
        "You notice little things that many people walk past.";

    }

    else if(choice==="walk"){

        bookText.innerHTML =
        "Sometimes moving forward is easier than standing still.";

    }

    else{

        bookText.innerHTML =
        "Your imagination fills empty spaces with entire worlds.";

    }

    setTimeout(()=>{

        bookText.innerHTML =
        "I think I'm beginning to understand you...";

    },3000);

    setTimeout(()=>{

        predictionMoment();

    },6000);

}
function predictionMoment(){

    bookText.innerHTML =
    "May I make a small guess?";

    setTimeout(()=>{

        bookText.innerHTML =
        "I think you notice feelings before people say them.";

    },2500);

    setTimeout(()=>{

        bookText.innerHTML =
        "Was I close?";

        choices.innerHTML = `

        <button class="choice"
        onclick="predictionAnswer('yes')">

        😊 That's surprisingly accurate.

        </button>

        <br><br>

        <button class="choice"
        onclick="predictionAnswer('maybe')">

        🤔 Maybe... a little.

        </button>

        <br><br>

        <button class="choice"
        onclick="predictionAnswer('no')">

        😄 Not even close.

        </button>

        `;

    },5000);

}

function predictionAnswer(answer){

    choices.innerHTML = "";

    if(answer==="yes"){

        bookText.innerHTML =
        "Then perhaps this book is listening carefully.";

    }

    else if(answer==="maybe"){

        bookText.innerHTML =
        "Fair enough. Every page teaches me something new.";

    }

    else{

        bookText.innerHTML =
        "Good. That means I still have more to discover about you.";

    }

    setTimeout(()=>{

        silentMoment();

    },4000);

}
function silentMoment(){

    choices.innerHTML="";

    bookText.innerHTML =
    "Before we continue...";

    setTimeout(()=>{

        bookText.innerHTML =
        "I have one small request.";

    },2500);

    setTimeout(()=>{

        bookText.innerHTML =
        "Don't touch anything for five seconds.";

    },5000);

    setTimeout(()=>{

        let count = 5;

        bookText.innerHTML = count;

        let timer = setInterval(()=>{

            count--;

            if(count>0){

                bookText.innerHTML = count;

            }

            else{

                clearInterval(timer);

                bookText.innerHTML =
                "Thank you.";

                setTimeout(()=>{

                    bookText.innerHTML =
                    "I wasn't measuring your patience.";

                },2500);

                setTimeout(()=>{

    bookText.innerHTML =
    "I just wanted this page to become a memory.";

    setTimeout(()=>{

        finalEnding();

    },3000);

},5000);

            }

        },1000);

    },8000);

}
function finalEnding(){

    choices.innerHTML = "";

    const story = localStorage.getItem("story_type");
    const memory = localStorage.getItem("memory_one");
    const life = localStorage.getItem("life_choice");
    const habit = localStorage.getItem("hidden_habit");

    let ending = "This wasn't just a story.\n\n";

    if(story === "peace"){
        ending += "You searched for peace. ";
    }
    else if(story === "adventure"){
        ending += "You welcomed the unknown. ";
    }
    else{
        ending += "You trusted curiosity. ";
    }

    if(memory === "letter"){
        ending += "Some words stayed with you. ";
    }
    else if(memory === "camera"){
        ending += "You protected memories. ";
    }
    else{
        ending += "You looked for hidden doors. ";
    }

    if(life === "music"){
        ending += "Music became your quiet companion. ";
    }
    else if(life === "alone"){
        ending += "Silence helped you grow. ";
    }
    else{
        ending += "You believed in sharing your heart. ";
    }

    if(habit === "window"){
        ending += "You notice the little things.";
    }
    else if(habit === "walk"){
        ending += "You keep moving forward.";
    }
    else{
        ending += "Your imagination lights the way.";
    }

    bookText.innerHTML = ending;
    setTimeout(()=>{

    choices.innerHTML = `

    <button class="choice"
    onclick="closeBook()">

    📖 Close The Book

    </button>

    `;

},6000);
}
function closeBook(){

    choices.innerHTML="";

    bookText.innerHTML =
    "Every ending is secretly a beginning.";

    setTimeout(()=>{

        bookText.innerHTML =
        "Thank you for letting me read a few pages of your heart.";

    },3000);

    setTimeout(()=>{

        window.location.href="/ending";

    },7000);

}
window.onload = showIntro;