const storyText = document.getElementById("storyText");
const options = document.getElementById("options");

const messages = [
    "You came.",
    "Most people open a book...",
    "But very few allow a book to open them.",
    "Before we begin...",
    "Tell me something."
];

let current = 0;

function showNextMessage() {

    if (current < messages.length) {

        storyText.style.opacity = 0;

        setTimeout(() => {

            storyText.innerText = messages[current];
            storyText.style.opacity = 1;

            current++;

            if (current < messages.length) {

                setTimeout(showNextMessage, 2500);

            } else {

                setTimeout(() => {

                    storyText.innerHTML =
                        "What kind of story are you looking for today?";

                    options.style.display = "block";

                }, 2500);

            }

        }, 500);

    }

}

window.onload = function () {
    setTimeout(showNextMessage, 1000);
};

function chooseStory(choice) {

    localStorage.setItem("storyType", choice);

    options.style.display = "none";

    storyText.innerHTML = "The Book closed its eyes...";

    setTimeout(() => {

        storyText.innerHTML = "It remembered your answer.";

    }, 2500);

    setTimeout(() => {

        storyText.innerHTML = "Your story has begun...";

    }, 5000);

    setTimeout(() => {

        window.location.href = "/ending";

    }, 7000);

}