const FONT_SRC = "./assets/ui/font.png";

const fontImage = new Image();
fontImage.src = FONT_SRC;

const dialogue = document.getElementById("dialogue-text");
const sprite = document.getElementById("sprite");
const choicesBox = document.getElementById("choices");
const finalVideo = document.getElementById("final-song");
const saveScreen = document.getElementById("save-screen");
const saveMessage = document.getElementById("save-message");
const saveOptions = document.getElementById("save-options");

const backgroundMusic = document.getElementById("background-music");
const talkingSound = document.getElementById("talking-sound");

const SCALE =
    window.innerWidth <= 950
        ? 0.18
        : 0.35;

const introDialogue = [
    {
        sprite: "suprised sprite.gif",
        text: "* You opened it!"
    },
    {
        sprite: "neutral sprite.gif",
        text: "* Hi."
    },
    {
        sprite: "awkward sprite.gif",
        text: "* I definetly went overboard with this..."
    
    },
    {
        sprite: "awkward sprite.gif",
        text: "* Like an unreasonable amount of time."
    },
      {
        sprite: "neutral sprite.gif",
        text: "* But I wanted to make something I knew you would like."
    },
      {
        sprite: "laughing sprite.gif",
        text: "* So here!"
    },
      {
        sprite: "talking sprite.gif",
        text: "* Today isnt just a gift."
    },
      {
        sprite: "happy sprite.gif",
        text: "* Its a quest!"

    },
    {
        sprite: "talking sprite.gif",
        text: "* Very. very important."

    },
    {
        sprite: "neutral sprite.gif",
        text: "* You will have to collect some treasures."

    },
    {
        sprite: "silly sprite.gif",
        text: "* And because a brave soul like yourself doesnt go untested..."

    },
    {
        sprite: "silly sprite.gif",
        text: "* You dont get these treasures for free..."

    },
    {
        sprite: "neutral sprite.gif",
        text: "* Each one is guarded by a question."

    },
    {
        sprite: "happy sprite.gif",
        text: "* Answer correctly and you get a clue to the next location."

    },
    {
        sprite: "laughing sprite.gif",
        text: "* You should have the first treasure already. Lets start!"

    },
    {
        sprite: "neutral sprite.gif",
        text: "* Heres your first question..."

    },
    {
        sprite: "neutral sprite.gif",
        text: "* What is the highest card in a standard deck of playing cards?"
    }
];

const clueOneDialogue = [
    {
        sprite: "happy sprite.gif",
        text: "* Great! You are on the right track."
    },
    {
        sprite: "happy sprite.gif",
        text: "* Now its time for your first clue..."
    },
    {
        sprite: "silly sprite.gif",
        text: "* You will see my humble chariot parked at the next location."
    },
    {
        sprite: "laughing sprite.gif",
        text: "* We have watched some pretty sunsets there."
    },
    {
        sprite: "silly sprite.gif",
        text: "* Oh... and the name is kind of like a fish."
    },
];

const treasureTwoDialogue = [
    {
        sprite: "suprised sprite.gif",
        text: "* You found the next treasure!"
    },
    {
        sprite: "silly sprite.gif",
        text: "* This one will last you a while hehe..."
    },
    {
        sprite: "neutral sprite.gif",
        text: "* Now I have a question. I hope you remember this one!"
    },
    {
        sprite: "happy sprite.gif",
        text: "* Where was our first picture taken together?"
    },
];

const clueTwoDialogue = [
    {
        sprite: "happy sprite.gif",
        text: "* Great! You are on the right track."
    },
    {
        sprite: "silly sprite.gif",
        text: "* Now its time for your second clue..."
    },
    {
        sprite: "laughing sprite.gif",
        text: "* You will see me again at the next spot!"
    },
    {
        sprite: "neutral sprite.gif",
        text: "* We usually walk here and play frisbee."
    },
    {
        sprite: "awkward sprite.gif",
        text: "* Under the bridge can get a little smelly though..."
    },
];

const treasureThreeDialogue = [
    {
        sprite: "suprised sprite.gif",
        text: "* You found the next treasure!"
    },
    {
        sprite: "sad sprite.gif",
        text: "* I felt bad for losing the other one so maybe this will work? "
    },  
    {
        sprite: "happy sprite.gif",
        text: "* At least we can match now!"
    },
    {   
        sprite: "laughing sprite.gif",
        text: "* A fresh start... if you will. I hope you like it!"
    },
    {   
        sprite: "talking sprite.gif",
        text: "* Now get serious. Question time."
    },
    {   
        sprite: "happy sprite.gif",
        text: "* What song did we connect through?"
    },
];

const clueThreeDialogue = [
    {
        sprite: "happy sprite.gif",
        text: "* Correct!"
    },
    {
        sprite: "silly sprite.gif",
        text: "* Now it is time for your third clue..."
    },
    {
        sprite: "neutral sprite.gif",
        text: "* We went here for our first date."
    },

    {
        sprite: "laughing sprite.gif",
        text: "* And where we have found our best sea glass."
    },
];

const treasureFourDialogue = [
    {
        sprite: "suprised sprite.gif",
        text: "* Wow already!"
    },
    {
        sprite: "happy sprite.gif",
        text: "* I used pieces from my own collection."
    },
    {
        sprite: "laughing sprite.gif",
        text: "* A little bit of me on a canvas."
    },
    { 
        sprite: "Neutral sprite.gif",
        text: "* All right. Final question."
    },
    {
        sprite: "happy sprite.gif",
        text: "* Where was our first I love you?"
    }
];

const clueFourDialogue = [
    {
        sprite: "happy sprite.gif",
        text: "* Amazing! Now theres one more back home."
    },
    {
        sprite: "laughing sprite.gif",
        text: "* See you there..."
    }
];

const treasureFiveDialogue = [
    {
        sprite: "awkward sprite.gif",
        text: "* Wait..."
    },
    {
        sprite: "suprised sprite.gif",
        text: "* It is not here?"
    },
    {
        sprite: "laughing sprite.gif",
        text: "* Just kidding!"
    },
    {
        sprite: "happy sprite.gif",
        text: "* I have it..."
    },
    {
        sprite: "laughing sprite.gif",
        text: "* You might want to get some headphones."
    }
];

function startNextSection() {
    if (currentQuestion === 2) {
        dialogueLines = treasureTwoDialogue;
    }
    else if (currentQuestion === 3) {
        dialogueLines = treasureThreeDialogue;
    }
    else if (currentQuestion === 4) {
        dialogueLines = treasureFourDialogue;
    }
    else if (currentQuestion === 5) {
        dialogueLines = treasureFiveDialogue;
    }
    else {
        console.error("No next treasure for question:", currentQuestion);
        return;
    }

    currentLine = 0;

    typeText(
        dialogueLines[currentLine].text,
        45,
        dialogueLines[currentLine].sprite
    );
}
let dialogueLines = introDialogue;
let currentLine = 0;

const baseRows = [
    { chars: "ABCDEFGHIJKLM", x: 14, y: 5, w: 49, h: 85 },
    { chars: "NOPQRSTUVWXYZ", x: 14, y: 110, w: 49, h: 95 },
    { chars: "abcdefghijklm", x: 14, y: 198, w: 49, h: 110 },
    { chars: "nopqrstuvwxyz", x: 14, y: 294, w: 49, h: 110 },
    { chars: ".!?;:,/\"'*(){}[]<>|", x: 0, y: 392, w: 33, h: 95 },
    { chars: "-_+=\\@#$%'&~`", x: 7, y: 488, w: 49, h: 100 }
];

const glyphFixes = {
    "*": { y:-12, x: -15, w: 8, h: 30, cropBottom: 0 },
    "x": { x: 4, w: 8 },
    "n": { x: -3, y:  0, w: 6, h: -2 },
    "!": { x: 7, w: -8 },
    ".": { x: 4, w: -10 },
    ",": { x: 4, w: -8 },
    "i": { x: 6, w: -12 },
    "l": { x: 5, w: -10 },
    "y": { x:  6, w: 8 },
    "m": { x:  1, w: 4 },
    "?": { x: 10, w: 4 },
    "Y": { x:  3, w: 4, y: -8},
    "'": { x: 29, w: 4, y: -5},
    "S": { x:  2, w: 4, y: -9},
    ",": { x:  1, w: -8, y: 0},
    "T": { x:  2, w: 4, y: -9},
    "V": { x:  2, w: 4, y: -9},
    "N": { x:  2, w: 4, y: -9},
    "W": { x:  2, w: 4, y: -9},
    "U": { x:  2, w: 4, y: -9},
    "O": { x:  2, w: 4, y: -9},
    "z": { x:  6, w: 4, y: -3},
    "R": { x:  2, w: 4, y: -9},
    "Y": { x:  4, w: 4, y: -9},
}

const fontMap = {};

for (const row of baseRows) {
    for (let i = 0; i < row.chars.length; i++) {
        const char = row.chars[i];
        const fix = glyphFixes[char] || {};

        fontMap[char] = {
            x: row.x + i * row.w + (fix.x || 0),
            y: row.y + (fix.y || 0),
            w: row.w + (fix.w || 0),
            h: row.h + (fix.h || 0),
            cropLeft: fix.cropLeft ?? 2,
            cropRight: fix.cropRight ?? 2,
            cropTop: fix.cropTop ?? 5,
            cropBottom: fix.cropBottom ?? 1
        };
    }
}
let musicStarted = false;

function startBackgroundMusic() {
    if (musicStarted) return;

    backgroundMusic.volume = 0.20;

    backgroundMusic.play()
        .then(() => {
            musicStarted = true;
        })
        .catch(error => {
            console.log("Music could not start:", error);
        });
}

function findChar(char) {
    return fontMap[char] || null;
}

function drawChar(char) {
    if (char === " ") {
        const spacer = document.createElement("span");
        spacer.style.display = "inline-block";
        spacer.style.width = "16px";
        return spacer;
    }

    const data = findChar(char);

    if (!data) {
        const missing = document.createElement("span");
        missing.textContent = char;
        missing.style.color = "white";
        return missing;
    }

    const canvas = document.createElement("canvas");

    const cropLeft = data.cropLeft;
    const cropRight = data.cropRight;
    const cropTop = data.cropTop;
    const cropBottom = data.cropBottom;

    canvas.width = data.w - cropLeft - cropRight;
    canvas.height = data.h - cropTop - cropBottom;

    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;

    ctx.drawImage(
        fontImage,
        data.x + cropLeft,
        data.y + cropTop,
        data.w - cropLeft - cropRight,
        data.h - cropTop - cropBottom,
        0,
        0,
        canvas.width,
        canvas.height
    );

    canvas.style.width = canvas.width * SCALE + "px";
    canvas.style.height = canvas.height * SCALE + "px";
    canvas.style.imageRendering = "pixelated";
    canvas.style.verticalAlign = "top";

    return canvas;
}

function drawText(text) {}
let typing = false;


async function typeText(text, speed = 45, spriteFile = null) {
    dialogue.innerHTML = "";
    typing = true;

    // Change sprite
    if (spriteFile) {
        sprite.src = "./assets/sprites/" + spriteFile;
    } else if (dialogueLines[currentLine]?.sprite) {
        sprite.src =
            "./assets/sprites/" + dialogueLines[currentLine].sprite;
    }

    // Start character talking sound
    talkingSound.currentTime = 0;
    talkingSound.volume = 0.35;

    talkingSound.play().catch(error => {
        console.log("Talking sound could not play:", error);
    });

    // Type the dialogue
    for (const char of text) {
        dialogue.appendChild(drawChar(char));
        await wait(speed);
    }

    // Stop talking as soon as typing finishes
    talkingSound.pause();
    talkingSound.currentTime = 0;

    typing = false;
}

let choosing = false;
let selectedChoice = 0;
let currentChoices = [];
let choiceMode = "question";

function showChoices(choices) {
    choicesBox.innerHTML = "";

    choiceMode = "question";
    currentChoices = choices;

    selectedChoice = 0;
    choosing = true;

    renderChoices();
}
const questionOne = [
    { text: "Ace of Hearts", correct: false },
    { text: "Ace of Spades", correct: true },
    { text: "King of Diamonds", correct: false },
    { text: "Joker", correct: false }
];

const questionTwo = [
    { text: "Good harbor", correct: false },
    { text: "Artspace Venue", correct: false },
    { text: "Embassy Diner", correct: true },
    { text: "Convention Center", correct: false }
];

const questionThree = [
    { text: "Skeleton Key", correct: false },
    { text: "The Stars Keep Calling My Name", correct: true },
    { text: "Utah", correct: false },
    { text: "Waiting Room", correct: false }
];

const questionFour = [
    { text: "Home", correct: false },
    { text: "Bella Verona", correct: false },
    { text: "Gunstock", correct: true },
    { text: "Niles Beach", correct: false }
];
let currentQuestion = 1;
function showHintChoices() {
    typeText(
        "* Need a hint?",
        45,
        "happy sprite.gif"
    ).then(() => {
        choicesBox.innerHTML = "";

        choiceMode = "hint";

        currentChoices = [
            { text: "Yes", value: "yes" },
            { text: "No", value: "no" }
        ];

        selectedChoice = 0;
        choosing = true;

        renderChoices();
    });
}

function renderChoices() {
    choicesBox.innerHTML = "";

    currentChoices.forEach((choice, index) => {
        const option = document.createElement("div");
        option.classList.add("choice-option");

        if (index === selectedChoice) {
            option.classList.add("selected");
        }

        // Draw each answer using your bitmap font
        for (const char of choice.text) {
            option.appendChild(drawChar(char));
        }

        option.addEventListener("click", (event) => {
            event.stopPropagation();

            selectedChoice = index;
            selectChoice();
        });

        choicesBox.appendChild(option);
    });
}
function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
document.addEventListener("keydown", (event) => {
    if (!choosing) return;

    if (event.key === "ArrowDown") {
        event.preventDefault();

        selectedChoice++;

        if (selectedChoice >= currentChoices.length) {
            selectedChoice = 0;
        }

        renderChoices();
    }

    if (event.key === "ArrowUp") {
        event.preventDefault();

        selectedChoice--;

        if (selectedChoice < 0) {
            selectedChoice = currentChoices.length - 1;
        }

        renderChoices();
    }

    if (event.key === "Enter") {
        event.preventDefault();
        selectChoice();
    }
});

function selectChoice() {
    const choice = currentChoices[selectedChoice];

    choicesBox.innerHTML = "";
    choosing = false;

    // Handle the Yes/No hint menu
    if (choiceMode === "hint") {
        choosing = true;

        if (choice.value === "yes") {
            typeText(
                "* Send me a message. I am always ready to help.",
                45,
                "happy sprite.gif"
            ).then(showContinueButton);
        } else {
            typeText(
                "* Good! Continue once you have opened the next treasure.",
                45,
                "happy sprite.gif"
            ).then(showContinueButton);
        }

        return;
    }

    // Handle incorrect answers
    if (!choice.correct) {
    typeText(
        "* Almost. Keep trying!",
        45,
        "sad sprite.gif"
    ).then(() => {
        if (currentQuestion === 1) {
            showChoices(questionOne);
        } else if (currentQuestion === 2) {
            showChoices(questionTwo);
        } else if (currentQuestion === 3) {
            showChoices(questionThree);
        }
        else if (currentQuestion === 4) {
            showChoices(questionFour);
        }
    });

    return;
}

// Handle correct answers
if (currentQuestion === 1) {
    dialogueLines = clueOneDialogue;
    currentQuestion = 2;
}
else if (currentQuestion === 2) {
    dialogueLines = clueTwoDialogue;
    currentQuestion = 3;
}
else if (currentQuestion === 3) {
    dialogueLines = clueThreeDialogue;
    currentQuestion = 4;
}
else if (currentQuestion === 4) {
    dialogueLines = clueFourDialogue;
    currentQuestion = 5;
}

currentLine = 0;

typeText(
    dialogueLines[currentLine].text,
    45,
    dialogueLines[currentLine].sprite
);
}
    function showContinueButton() {
    choicesBox.innerHTML = "";

    const continueButton = document.createElement("div");
    continueButton.classList.add("choice-option", "continue-option");

    for (const char of "Continue") {
        continueButton.appendChild(drawChar(char));
    }

    continueButton.addEventListener("click", (event) => {
        event.stopPropagation();

        choicesBox.innerHTML = "";
        choosing = false;

        startNextSection();
    });

    choicesBox.appendChild(continueButton);
}

function showFinalContinueButton() {
    choicesBox.innerHTML = "";
    choosing = true;

    const continueButton = document.createElement("div");
    continueButton.classList.add(
        "choice-option",
        "continue-option"
    );

    for (const char of "Continue") {
        continueButton.appendChild(drawChar(char));
    }

    continueButton.addEventListener("click", (event) => {
        event.stopPropagation();

        choicesBox.innerHTML = "";
        choosing = false;

        dialogueLines = treasureFiveDialogue;
        currentLine = 0;

        typeText(
            dialogueLines[currentLine].text,
            45,
            dialogueLines[currentLine].sprite
        );
    });

    choicesBox.appendChild(continueButton);
}

function playFinalSong() {
    backgroundMusic.pause();
    document.getElementById("background").style.display = "none";
    sprite.style.display = "none";
    document.getElementById("dialogue-box").style.display = "none";
    choicesBox.style.display = "none";

    finalVideo.classList.remove("hidden");
    finalVideo.style.display = "block";

    finalVideo.currentTime = 0;

    const playPromise = finalVideo.play();

    if (playPromise !== undefined) {
        playPromise
            .then(() => {
                console.log("Video playing!");
            })
            .catch(error => {
                console.error("Video playback failed:", error);
            });
    }
}
// -------------------------
// START GAME
// -------------------------

fontImage.onload = () => {
    console.log("Font loaded!");

    typeText(
        dialogueLines[currentLine].text,
        45,
        dialogueLines[currentLine].sprite
    );
};


// -------------------------
// SAVE SCREEN TEXT
// -------------------------

function drawSaveText(container, text) {
    container.innerHTML = "";

    for (const char of text) {
        container.appendChild(drawChar(char));
    }
}


// -------------------------
// DETERMINATION SCREEN
// -------------------------

function showDeterminationScreen() {
    console.log("SHOWING DETERMINATION SCREEN");

    finalVideo.pause();
    finalVideo.currentTime = 0;
    finalVideo.classList.add("hidden");
    finalVideo.style.display = "none";

    saveScreen.classList.remove("hidden");
    saveScreen.style.display = "flex";

    drawSaveText(
        saveMessage,
        "* These months fill you with determination."
    );

    saveOptions.innerHTML = "";

    const continueOption = document.createElement("div");
    continueOption.classList.add(
        "choice-option",
        "continue-option"
    );

    for (const char of "Continue?") {
        continueOption.appendChild(drawChar(char));
    }

    continueOption.addEventListener("click", (event) => {
        event.stopPropagation();
        finishGame();
    });

    saveOptions.appendChild(continueOption);
}


// -------------------------
// FINAL MESSAGE
// -------------------------

function finishGame() {
    saveOptions.innerHTML = "";
finalVideo.pause();
finalVideo.currentTime = 0;
    drawSaveText(
        saveMessage,
        "* Happy (late) six months."
    );
}


// -------------------------
// NORMAL DIALOGUE CLICKS
// -------------------------

document.addEventListener("click", () => {

      startBackgroundMusic();

    // Don't run dialogue clicks while save screen is showing
    if (!saveScreen.classList.contains("hidden")) {
        return;
    }
    // rest of your existing code...
    if (typing || choosing) return;

    currentLine++;

    if (currentLine >= dialogueLines.length) {
        currentLine = dialogueLines.length - 1;

        // QUESTION ONE
        if (dialogueLines === introDialogue) {
            currentQuestion = 1;
            showChoices(questionOne);
        }

        // CLUE ONE -> HINT
        else if (dialogueLines === clueOneDialogue) {
            showHintChoices();
        }

        // QUESTION TWO
        else if (dialogueLines === treasureTwoDialogue) {
            currentQuestion = 2;
            showChoices(questionTwo);
        }

        // CLUE TWO -> HINT
        else if (dialogueLines === clueTwoDialogue) {
            showHintChoices();
        }

        // QUESTION THREE
        else if (dialogueLines === treasureThreeDialogue) {
            currentQuestion = 3;
            showChoices(questionThree);
        }

        // CLUE THREE -> HINT
        else if (dialogueLines === clueThreeDialogue) {
            showHintChoices();
        }

        // QUESTION FOUR
        else if (dialogueLines === treasureFourDialogue) {
            currentQuestion = 4;
            showChoices(questionFour);
        }

        // CLUE FOUR -> FINAL TREASURE
        // No hint here!
       else if (dialogueLines === clueFourDialogue) {
    showFinalContinueButton();
}

        // FINAL DIALOGUE -> VIDEO
        else if (dialogueLines === treasureFiveDialogue) {
            playFinalSong();
        }

        return;
    }

    typeText(
        dialogueLines[currentLine].text,
        45,
        dialogueLines[currentLine].sprite
    );
});


// -------------------------
// WHEN VIDEO FINISHES
// -------------------------

finalVideo.addEventListener("ended", () => {
    console.log("VIDEO ENDED!");
    showDeterminationScreen();
});