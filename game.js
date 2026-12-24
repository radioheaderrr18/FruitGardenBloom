const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const dialogueTypingSound = new Audio("assets/dialogue-typing-louder.wav");
dialogueTypingSound.loop = true;
dialogueTypingSound.volume = 0.6;
const angryTypingSound = new Audio("assets/dialogue-angry.wav");
angryTypingSound.loop = true;
angryTypingSound.volume = 0.65;
const jumpSound = new Audio("assets/jump.mp3");
jumpSound.volume = 0.5;

const groundShakeSound = new Audio("assets/ground-shake.mp3");
groundShakeSound.volume = 0.7;

const bossRoarSound = new Audio("assets/venus-boss.mp3");
bossRoarSound.volume = 0.8;
const cherryVictorySound = new Audio("assets/cherry-victory.mp3");
cherryVictorySound.volume = 0.7;
const knifeSound = new Audio("assets/knife-throw.mp3");
knifeSound.volume = 0.7;
const bombSound = new Audio("assets/cherry-bomb.mp3");
bombSound.volume = 0.8;
const swordSound = new Audio("assets/sword-slash.mp3");
swordSound.volume = 0.6;
const bossHitSound = new Audio("assets/boss-hit.mp3");
bossHitSound.volume = 0.8;
const bossDefeatSound = new Audio("assets/boss-defeat.mp3");
bossDefeatSound.volume = 0.8;
const strawberryTransformSound = new Audio("assets/strawberry-transform.mp3");
strawberryTransformSound.volume = 0.7;

const blueberryTransformSound = new Audio("assets/blueberry-transform.mp3");
blueberryTransformSound.volume = 0.7;

const twinsSplitSound = new Audio("assets/twins-split.mp3");
twinsSplitSound.volume = 0.7;

const twinsRejoinSound = new Audio("assets/twins-rejoin.mp3");
twinsRejoinSound.volume = 0.7;
const endingSound = new Audio("assets/garden-ending.mp3");
endingSound.volume = 0.8;
endingSound.loop = false;
const portalSound = new Audio("assets/portal-whoosh.mp3");
portalSound.volume = 0.8;
const lilyPadSound = new Audio("assets/lilypad-splash.mp3");
lilyPadSound.volume = 0.6;

const waterFallSound = new Audio("assets/water-fall.mp3");
waterFallSound.volume = 0.8;
function playDialogueSound(talking, annoyed) {
    const sound = annoyed
        ? angryTypingSound
        : dialogueTypingSound;

    const other = annoyed
        ? dialogueTypingSound
        : angryTypingSound;

    if (!other.paused) {
        other.pause();
        other.currentTime = 0;
    }

    if (talking && sound.paused) {
        sound.play().catch(() => {});
    } else if (!talking && !sound.paused) {
        sound.pause();
        sound.currentTime = 0;
    }
}
const worldWidth = 6000;
let cameraX = 0;
const strawberry = new Image();
strawberry.src = "assets/strawberry.png";
const walkImage = new Image();
walkImage.src = "assets/strawberry-walk.png";
const danceImage = new Image();
danceImage.src = "assets/strawberry-dance.png";
const strawberrySpin = new Image();
strawberrySpin.src = "assets/strawberry-spin.png";

const blueberrySpin = new Image();
blueberrySpin.src = "assets/blueberry-spin.png";

const blueberry = new Image();
blueberry.src = "assets/blueberry.png";
const blueberryWalk = new Image();
blueberryWalk.src = "assets/blueberry-walk.webp";
const blueberryEmote = new Image();
blueberryEmote.src = "assets/blueberry-emote.png";
const blueberryVictory = new Image();
blueberryVictory.src = "assets/blueberry-victory.png";
const cherryTransformation = new Image();
cherryTransformation.src = "assets/cherry-transformation.png";
const cherryTransformFinal = new Image();
cherryTransformFinal.src = "assets/cherry-transform-final.png";

const cherryTwins = new Image();
cherryTwins.src = "assets/cherry-twins.png";
const cherryTwinsWalk = new Image();
cherryTwinsWalk.src = "assets/cherry-twins-walk.png";
const cherryTwinsSurprised = new Image();
cherryTwinsSurprised.src = "assets/cherry-twins-surprised.png";
const twinsSplit = new Image();
twinsSplit.src = "assets/twins-split.png";
const girlBattle = new Image();
girlBattle.src = "assets/girl-battle.png";

const boyBattle = new Image();
boyBattle.src = "assets/boy-battle.png";
const cherryBoyCombat = new Image();
cherryBoyCombat.src = "assets/cherry-boy-combat.png";

const cherryGirlCombat = new Image();
cherryGirlCombat.src = "assets/cherry-girl-combat.png";
// Final dialogue sprite sheets
const cherryGirlFinal = new Image();
cherryGirlFinal.src = "assets/cherry-girl-final.png";

const cherryBoyFinal = new Image();
cherryBoyFinal.src = "assets/cherry-boy-final.png";
const finalCelebration = new Image();
finalCelebration.src = "assets/final-celebration.webp";
const celebrationCenters = [
    [122, 328, 520, 725, 925, 1108, 1280, 1450],
    [120, 325, 520, 715, 910, 1090, 1270, 1450],
    [120, 320, 515, 710, 900, 1075, 1250, 1440],
    [115, 310, 500, 700, 885, 1070, 1250, 1435]
];

const celebrationRows = [
    { y: 0, height: 248 },
    { y: 260, height: 235 },
    { y: 500, height: 247 },
    { y: 750, height: 270 }
];

let finalCelebrationStart = null;
const cherryGirlClosed = new Image();
cherryGirlClosed.src = "assets/cherry-girl-talk-closed.png";

const cherryGirlOpen = new Image();
cherryGirlOpen.src = "assets/cherry-girl-talk-open.png";
const cherryGirlMadClosed = new Image();
cherryGirlMadClosed.src = "assets/cherry-girl-mad-closed.png";

const cherryGirlMadOpen = new Image();
cherryGirlMadOpen.src = "assets/cherry-girl-mad-open.png";
const cherryGirlConfused = new Image();
cherryGirlConfused.src = "assets/cherry-girl-confused.png";

const cherryBoyClosed = new Image();
cherryBoyClosed.src = "assets/cherry-boy-talk-closed.png";

const cherryBoyOpen = new Image();
cherryBoyOpen.src = "assets/cherry-talk-boy-open.png";
const berryImage = new Image();
berryImage.src = "assets/berry.png";
const blueberryCollectible = new Image();
blueberryCollectible.src = "assets/blueberry-collectible.png";
const tulip = new Image();
tulip.src = "assets/tulip.png";
const lilyPad = new Image();
lilyPad.src = "assets/lilypad.png";
const venusFlytrap = new Image();
venusFlytrap.src = "assets/venus-flytrap.png";
const venusBoss = new Image();
venusBoss.src = "assets/venus boss.png";
venusBoss.onload = () => {
    console.log("Venus boss loaded successfully!");
};

venusBoss.onerror = () => {
    console.error("Venus boss image failed to load!");
};
const cherryCollectible = new Image();
cherryCollectible.src = "assets/cherry-collectible.png";
let x = 100;
let y = 300;
let velocityY = 0;
let gravity = 0.32;
let moveRight = false;
let moveLeft = false;
let speed = 6;
let facingRight = true;
let walkTime = 0;
let bounce = 0;
let walkFrame = 0;
let frameTimer = 0;
let stretchX = 1;
let stretchY = 1;
let idleTime = 0;
let cloudX = 100;
let cloudX2 = 550;
let landingTimer = 0;
let wasInAir = false;
let score = 0;
let blueberryVictoryStart = null;
let cherryTransforming = false;
let cherryTransformationStart = 0;
const cherryTransformationDuration = 900;
let nightOpacity = 0;
let level3IntroStart = 0;
let level3IntroShown = false;

let cherryEntering = false;
let cherryEntranceDone = false;
let cherryEntranceOpacity = 1;
let dialogueActive = false;
let dialogueIndex = 0;
let dialogueStart = 0;
let dialogueFinished = false;
let dialogueFadeStart = 0;
let dialogueFading = false;
let bossDialogueStarted = false;
let bossDialogueActive = false;
let bossCutsceneActive = false;
let bossCutsceneStarted = false;
let bossCutsceneStart = 0;
let bossCutsceneStage = 0;
let cherryStolenTime = 0;
let groundShaking = false;
let groundShakeStart = 0;
let bossAppearing = false;
let bossAppearanceStart = 0;
let bossBattleActive = false;
let twinsSplitting = false;
let twinsSplitStart = 0;
let twinsSplitDone = false;

const twinsSplitDuration = 1200;
// Cherry Boy combat
const boyCombatFrames = {
    idle: [
        [20, 5, 340, 350],
        [380, 5, 340, 350],
        [740, 5, 340, 350],
        [1102, 5, 340, 350]
    ],
    run: [
        [20, 367, 340, 350],
        [380, 367, 340, 350],
        [740, 367, 340, 350],
        [1102, 367, 340, 350]
    ],
    attack: [
        [20, 729, 340, 350],
        [380, 729, 340, 350],
        [740, 729, 340, 350],
        [1102, 729, 340, 350]
    ]
};
let boyCombatState = "idle";
let boyCombatStart = 0;
let boyRunSpeed = 12;
let boyAttackDamage = 3;
let boyAttackCooldown = 800;
let boyLastAttack = 0;

// Cherry Girl combat
const girlCombatFrames = {
    idle: [
        [180, 0, 220, 250],
        [495, 0, 220, 250],
        [810, 0, 220, 250],
        [1125, 0, 220, 250]
    ],
    walk: [
        [180, 248, 220, 250],
        [495, 248, 220, 250],
        [810, 248, 220, 250],
        [1125, 248, 220, 250]
    ],
    knife: [
        [180, 500, 220, 250],
        [495, 500, 220, 250],
        [810, 500, 220, 250],
        [1125, 500, 220, 250]
    ],
    bomb: [
        [180, 750, 220, 250],
        [495, 750, 220, 250],
        [810, 750, 220, 250],
        [1125, 750, 220, 250]
    ]
};
let girlCombatState = "idle";
let girlCombatStart = 0;
let knifeDamage = 15;
let bombDamage = 5;
let knifeCooldown = 600;
let bombCooldown = 3000;
let lastKnifeThrow = -Infinity;
let lastBombThrow = -Infinity;

// Projectiles and boss stun
const thrownKnives = [];
const stickyBombs = [];
let bossStunnedUntil = 0;
// Boss battle defeat system
// Final boss victory sequence
let bossDefeated = false;
let bossDeathStart = 0;

const bossDeathDuration = 2200;

let finalCherryReleased = false;
let lastCherryPromptStart = 0;
let finalCherryCollected = false;

let twinsReuniting = false;
let twinsReunionStart = 0;
// Cherry twins reunion animation
let reunionAnimating = false;
let reunionAnimationStart = 0;
let reunionAnimationDone = false;

const reunionAnimationDuration = 1200;

let gameCompleted = false;
let gameCompletionStart = 0;
let bossBattleLost = false;
let bossDefeatTime = 0;

let boyKnockedOut = false;

let battleStartX = 0;
let battleStartBoyX = 0;
let bossAttackState = "idle";
let bossAttackStart = 0;
let bossLastAttack = 0;
let bossAttackCooldown = 2500;

const bossThorns = [];
const bossVines = [];
// Ground slam attack variables
let groundSlam = null;

const slamWarningDuration = 800;
const slamImpactDuration = 300;
const slamRecoveryDuration = 400;
const slamWidth = 150;

let girlLastHit = -Infinity;
let boyLastHit = -Infinity;

const hitInvincibility = 1000;

let vineDamage = 15;
let thornDamage = 10;
let slamDamage = 20;

const cherryGirl = {
    x: 0,
    y: 300,
    health: 100,
    maxHealth: 100,
    velocityY: 0,
    facingRight: true
};

const cherryBoy = {
    x: 0,
    y: 300,
    health: 100,
    maxHealth: 100,
    velocityY: 0,
    facingRight: true
};
const boss = {
    x: 0,
    y: 400,
    width: 420,
    height: 340,
    health: 100,
    maxHealth: 100,
    visible: false
};

const finalCherry = {
    x: 0,
    y: 260,
    visible: false
};
let battleDialogueActive = false;
let battleDialogueStarted = false;
// Final cherry twins dialogue
let finalDialogueStarted = false;
let finalDialogueActive = false;

const finalDialogue = [
    {
        speaker: "Cherry Girl",
        text: "WE DID IT! All six cherries!",
        girl: true
    },
    {
        speaker: "Cherry Boy",
        text: "Great... Can I go back to sleep now?",
        girl: false
    },
    {
        speaker: "Cherry Girl",
        text: "Seriously?! We just defeated a giant plant!",
        girl: true
    },
    {
        speaker: "Cherry Boy",
        text: "Exactly. I'm exhausted.",
        girl: false
    },
    {
        speaker: "Cherry Girl",
        text: "Fine... but you're carrying the cherries.",
        girl: true
    },
    {
        speaker: "Cherry Boy",
        text: "...I should've stayed asleep.",
        girl: false
    }
];

const battleDialogue = [
    {
        speaker: "Cherry Girl",
        text: "Ready to take what's ours?",
        girl: true
    },
    {
        speaker: "Cherry Boy",
        text: "Yes.",
        girl: false
    }
];
const bossDialogue = [
    {
        speaker: "Cherry Girl",
        text: "Aren't there 6 cherries to collect? Where's the 6th?",
        girl: true
    },
    {
        speaker: "Cherry Boy",
        text: "Maybe it went to sleep...",
        girl: false
    },
    {
        speaker: "Cherry Girl",
        text: "Cherries don't sleep!",
        girl: true
    },
    {
        speaker: "Cherry Boy",
        text: "Wait... isn't that it over there?",
        girl: false
    }
];
const cherryDialogue = [
    {
        speaker: "Cherry Girl",
        text: "Come on! We've got six cherries to collect!",
        girl: true
    },
    {
        speaker: "Cherry Boy",
        text: "Five more minutes...",
        girl: false
    },
    {
        speaker: "Cherry Girl",
        text: "You're literally walking in your sleep.",
        girl: true
    },
    {
        speaker: "Cherry Boy",
        text: "Zzz...",
        girl: false
    }
];

const cherryEntrancePortal = {
    x: 40,
    y: 240,
    width: 100,
    height: 160
};
let portalScale = 1;
let portalOpacity = 1;
let enteringPortal = false;
let transforming = false;
let transformationStart = 0;
let currentLevel = 1;
let fadeOpacity = 1;
const fadeStart = 4000;
const fadeDuration = 1500;
let level2IntroStart = 0;
let level2IntroShown = false;
let blueberryEntering = false;
let blueberryEntranceDone = false;
let entrancePortalOpacity = 1;
const lilyPads = Array.from({ length: 6 }, (_, i) => ({
    x: 340 + i * 190,
    y: 400,
    width: 125,
    sink: 0,
    sinkVelocity: 0,
    ripple: 0,
    phase: i * 0.8
}));
const flytraps = [
    { x: 350, y: 325, width: 110, cycle: 4000 },
    { x: 550, y: 245, width: 110, cycle: 3500 },
    { x: 750, y: 165, width: 110, cycle: 3000 },
    { x: 950, y: 165, width: 110, cycle: 2800 },
    { x: 1150, y: 245, width: 110, cycle: 2500 }
];
const cherries = flytraps.map(trap => ({
    x: trap.x + trap.width / 2 - 20,
    y: trap.y - 130,
    collected: false
}));
let standingOnFlytrap = null;
let lastSafeX = 220;
let standingOnLilyPad = null;
const blueberries = lilyPads.map(pad => ({
    x: pad.x + pad.width / 2 - 20,
    y: pad.y - 160,
    collected: false
}));

const entrancePortal = {
    x: 40,
    y: 240,
    width: 100,
    height: 160
};
const portal = {
    x: 1450,
    y: 240,
    width: 100,
    height: 160
};
const blueberryPortal = {
    x: 1700,
    y: 240,
    width: 100,
    height: 160
};
const berry = {
    x: 320,
    y: 180,
    collected: false
};
const berry2 = {
    x: 520,
    y: 100,
    collected: false
};
const berry3 = {
    x: 700,
    y: 30,
    collected: false
};
const berry4 = {
    x: 880,
    y: 20,
    collected: false
};

const berry5 = {
    x: 1060,
    y: 100,
    collected: false
};

const berry6 = {
    x: 1240,
    y: 180,
    collected: false
};
const platform = {
    x: 295,
    y: 325,
    width: 90
};
const platform2 = {
    x: 495,
    y: 245,
    width: 90
};
const platform3 = {
    x: 675,
    y: 165,
    width: 90
};

const platform4 = {
    x: 855,
    y: 165,
    width: 90
};

const platform5 = {
    x: 1035,
    y: 245,
    width: 90
};

const platform6 = {
    x: 1215,
    y: 325,
    width: 90
};

strawberry.onload = function() {
    ctx.drawImage(strawberry, x, y, 80, 100);
};
const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");
const jumpBtn = document.getElementById("jumpBtn");

leftBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    leftBtn.setPointerCapture(e.pointerId);
    moveLeft = true;
});

rightBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    rightBtn.setPointerCapture(e.pointerId);
    moveRight = true;
});

["pointerup", "pointercancel", "lostpointercapture"].forEach(type => {
    leftBtn.addEventListener(type, () => {
        moveLeft = false;
    });

    rightBtn.addEventListener(type, () => {
        moveRight = false;
    });
});

jumpBtn.addEventListener("pointerdown", (e) => {
    if (dialogueActive) {
    e.preventDefault();
    advanceDialogue();
    return;
}
    e.preventDefault();
    if (velocityY === 0) {
        if (currentLevel !== 2) {
    jumpSound.currentTime = 0;
    jumpSound.play().catch(() => {});
}
        velocityY = currentLevel === 1 && x >= 800
    ? -7.4
    : -8.5;
    }
});
// Restart the boss battle
const retryBossBtn =
    document.getElementById("retryBossBtn");

retryBossBtn.addEventListener("click", function() {

    if (!bossBattleLost) return;

    // Reset battle status
    bossBattleLost = false;
    bossBattleActive = true;
    bossCutsceneActive = false;
    boyKnockedOut = false;

    // Restore health
    cherryGirl.health = 100;
    cherryBoy.health = 100;
    boss.health = 100;

    // Reset Cherry Girl
    x = battleStartX;
    y = 300;
    velocityY = 0;
    facingRight = true;

    cherryGirl.x = x;
    cherryGirl.y = y;
    cherryGirl.velocityY = 0;

    // Reset Cherry Boy
    cherryBoy.x = battleStartBoyX;
    cherryBoy.y = 300;
    cherryBoy.velocityY = 0;
    cherryBoy.facingRight = true;

    // Reset animations
    girlCombatState = "idle";
    boyCombatState = "idle";

    // Reset movement
    moveLeft = false;
    moveRight = false;

    // Clear previous attacks
    bossThorns.length = 0;
    bossVines.length = 0;
    thrownKnives.length = 0;
    stickyBombs.length = 0;

    groundSlam = null;

    // Reset attack timers
    bossAttackState = "idle";
    bossLastAttack = performance.now();
    bossStunnedUntil = 0;

    lastKnifeThrow = -Infinity;
    lastBombThrow = -Infinity;
    girlLastHit = -Infinity;
    boyLastHit = -Infinity;
    boyLastAttack = 0;

    // Hide retry button
    retryBossBtn.style.display = "none";
});
document.getElementById("mainMenuBtn")
    .addEventListener("click", function() {
        window.location.reload();
    });
    document.getElementById("playAgainBtn")
    .addEventListener("click", function() {
        sessionStorage.setItem("playAgain", "true");
        window.location.reload();
    });
const startBattleBtn = document.getElementById("startBattleBtn");

startBattleBtn.addEventListener("click", function() {

    document.getElementById("bossInstructions").style.display = "none";

    bossCutsceneActive = false;
    bossBattleActive = true;

    moveLeft = false;
    moveRight = false;
    velocityY = 0;

    bossLastAttack = performance.now();
    boyLastAttack = performance.now();

    battleStartX = x;
    battleStartBoyX = cherryBoy.x;

    startBattleBtn.blur();
});
const knifeBtn = document.getElementById("knifeBtn");
const bombBtn = document.getElementById("bombBtn");

knifeBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();

    document.dispatchEvent(
        new KeyboardEvent("keydown", {
            code: "KeyZ",
            key: "z"
        })
    );
});

bombBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();

    document.dispatchEvent(
        new KeyboardEvent("keydown", {
            code: "KeyX",
            key: "x"
        })
    );
});
document.addEventListener("keydown", function(event) {
    if (bossBattleActive && boss.health > 0 && !dialogueActive) {
    const now = performance.now();

    if ((event.code === "ShiftLeft" ||
     event.code === "ShiftRight" ||
     event.code === "KeyZ") && !event.repeat &&
        now - lastKnifeThrow >= knifeCooldown) {

        girlCombatState = "knife";
        girlCombatStart = now;
        lastKnifeThrow = now;
        knifeSound.currentTime = 0;
knifeSound.play().catch(() => {});

        thrownKnives.push({
            x: x + 40,
            y: y + 35,
            speed: facingRight ? 15 : -15
        });
    }

    if (event.code === "KeyX" && !event.repeat &&
        now - lastBombThrow >= bombCooldown) {

        girlCombatState = "bomb";
        girlCombatStart = now;
        lastBombThrow = now;

        stickyBombs.push({
            x: x + 40,
            y: y + 25,
            speed: facingRight ? 10 : -10,
            velocityY: -5
        });
    }
}
    if (dialogueActive) {
    if (event.code === "Space") {
        event.preventDefault();

        if (!event.repeat) {
            advanceDialogue();
        }
    }
    return;
}

    if (event.key === "ArrowRight") {
       moveRight = true;
    }

    if (event.key === "ArrowLeft") {
       	moveLeft = true;
    }
if (event.code === "Space" && velocityY === 0) {
    jumpSound.currentTime = 0;
jumpSound.play().catch(() => {});
   velocityY = currentLevel === 1 && x + 80 > platform3.x && y < 300 ? -4.5 : -8.5;
}
    ctx.clearRect(0, 0, 800, 450);
   
    ctx.drawImage(strawberry, x, y, 80, 100);

});

document.addEventListener("keyup", function(event) {
    if (event.key === "ArrowRight") {
        moveRight = false;
    }

    if (event.key === "ArrowLeft") {
        moveLeft = false;
    }
   
});
// Draw the final dialogue character poses
function drawFinalBackground() {

    // Sunrise sky
    const sky = ctx.createLinearGradient(0, 0, 0, 450);

    sky.addColorStop(0, "#f5b6cf");
    sky.addColorStop(0.5, "#ffe1c4");
    sky.addColorStop(1, "#fff4d6");

    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 800, 450);

    // Rising sun
    ctx.save();

    ctx.shadowColor = "#fff0b3";
    ctx.shadowBlur = 40;
    ctx.fillStyle = "#fff4bd";

    ctx.beginPath();
    ctx.arc(400, 190, 65, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Distant hills
    ctx.fillStyle = "#c5dfb5";

    ctx.beginPath();
    ctx.ellipse(150, 350, 280, 130, 0, 0, Math.PI * 2);
    ctx.ellipse(650, 350, 280, 130, 0, 0, Math.PI * 2);
    ctx.fill();

    // Garden ground
    ctx.fillStyle = "#a8ce98";
    ctx.fillRect(0, 330, 800, 120);

    // Grass edge
    ctx.fillStyle = "#8fbe83";
    ctx.fillRect(0, 330, 800, 8);
}
function drawFinalFlowers() {

    if (finalCelebrationStart === null) return;

    const elapsed = performance.now() - finalCelebrationStart;

    const colors = [
        "#f4a6c5",
        "#b6a4e3",
        "#fff0a8",
        "#ffffff"
    ];

    for (let i = 0; i < 24; i++) {

        const fx = 20 + i * 33;
        const fy = 355 + Math.sin(i * 2.4) * 12;

        const growth = Math.max(0, Math.min(
            (elapsed - i * 90) / 600, 1
        ));

        ctx.save();
        ctx.translate(fx, fy);
        ctx.scale(growth, growth);

        // Green stem
        ctx.strokeStyle = "#649b62";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 20);
        ctx.lineTo(0, 0);
        ctx.stroke();

        // Flower petals
        ctx.fillStyle = colors[i % colors.length];

        for (let p = 0; p < 5; p++) {

            const angle = p * Math.PI * 2 / 5;

            ctx.beginPath();
            ctx.arc(
                Math.cos(angle) * 7,
                Math.sin(angle) * 7,
                5, 0, Math.PI * 2
            );
            ctx.fill();
        }

        // Flower center
        ctx.fillStyle = "#f5cf70";
        ctx.beginPath();
        ctx.arc(0, 0, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
}
function drawFinalText() {

    ctx.save();
    ctx.textAlign = "center";

    // Main title
    ctx.fillStyle = "#a64d79";
    ctx.font = "bold 38px Arial";
    ctx.fillText("The Garden Is Blooming!", 400, 65);

    // Subtitle
    ctx.fillStyle = "#946b87";
    ctx.font = "18px Arial";
    ctx.fillText(
        "Three adventures. Four heroes. One beautiful garden.",
        400, 100
    );

    // Collection result
    ctx.fillStyle = "#527e50";
    ctx.font = "bold 20px Arial";
    ctx.fillText("18/18 Fruits Collected!", 400, 370);

    // Closing message
    ctx.fillStyle = "#a64d79";
    ctx.font = "bold 23px Arial";
    ctx.fillText("Thank you for playing!", 400, 395);

    ctx.restore();
}
function drawFinalScene() {

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    drawFinalBackground();
    drawFinalCelebration();
    drawFinalFlowers();
    // drawFinalPetals();
    drawFinalText();

    ctx.restore();
}
function drawFinalCelebration() {
    if (!finalCelebration.complete ||
        !finalCelebration.naturalWidth) return;

    if (finalCelebrationStart === null) {
        finalCelebrationStart = performance.now();
    }

    const elapsed = performance.now() - finalCelebrationStart;

    const positions = [160, 320, 480, 640];
    const speeds = [180, 350, 100, 130];

    const scaleX = finalCelebration.naturalWidth / 1536;
    const scaleY = finalCelebration.naturalHeight / 1024;

    for (let i = 0; i < 4; i++) {

        const frame = Math.min(7,
            Math.floor(elapsed / speeds[i]));

        const center = celebrationCenters[i][frame];
        const row = celebrationRows[i];

        const cropWidth = 174;
        const drawHeight = 180;
        const drawWidth = cropWidth / row.height * drawHeight;

        ctx.drawImage(
            finalCelebration,
            (center - cropWidth / 2) * scaleX,
            row.y * scaleY,
            cropWidth * scaleX,
            row.height * scaleY,
            positions[i] - drawWidth / 2,
            150,
            drawWidth,
            drawHeight
        );
    }
}
function drawFinalDialoguePortrait() {

    const isGirl = dialogueIndex % 2 === 0;

    const image = isGirl
        ? cherryGirlFinal
        : cherryBoyFinal;

    const frame = Math.floor(dialogueIndex / 2);

    if (!image.complete || image.naturalWidth === 0) {
        return;
    }

    const fw = image.naturalWidth / 3;
    const fh = image.naturalHeight;

    const height = 280;
    const width = height * fw / fh;

    const centerX = isGirl ? 220 : 580;

    ctx.imageSmoothingEnabled = false;

    ctx.drawImage(
        image,
        frame * fw,
        0,
        fw,
        fh,
        centerX - width / 2,
        310 - height,
        width,
        height
    );
}
function advanceDialogue() {
    if (dialogueFading) return;
    if (!dialogueActive) return;

    const dialogue = finalDialogueActive
    ? finalDialogue[dialogueIndex]
    : battleDialogueActive
        ? battleDialogue[dialogueIndex]
        : bossDialogueActive
            ? bossDialogue[dialogueIndex]
            : cherryDialogue[dialogueIndex];
    const elapsed = performance.now() - dialogueStart;

    // Reveal the full sentence if still typing
    if (elapsed < dialogue.text.length * 35) {
        dialogueStart = performance.now() -
            dialogue.text.length * 35;
        return;
    }

    dialogueIndex++;

    // End the conversation
   const activeDialogue = finalDialogueActive
    ? finalDialogue
    : battleDialogueActive
        ? battleDialogue
        : bossDialogueActive
            ? bossDialogue
            : cherryDialogue;

if (dialogueIndex >= activeDialogue.length) {
    dialogueIndex = activeDialogue.length - 1;
    dialogueFading = true;
    dialogueFadeStart = performance.now();
    moveLeft = false;
    moveRight = false;
    return;
}

    dialogueStart = performance.now();
}

// Click or tap to continue
canvas.addEventListener("click", () => {
    if (dialogueActive) {
        advanceDialogue();
    }
});
function drawTwinHealthBars() {

    if (!bossBattleActive) return;

    ctx.save();

    function drawHealthBar(px, py, name, health, color) {

        const barWidth = 180;
        const barHeight = 16;

        // Character name
        ctx.font = "bold 15px Arial";
        ctx.textAlign = "center";
        ctx.fillStyle = color;

        ctx.fillText(name, px + barWidth / 2, py - 7);

        // Empty health bar
        ctx.fillStyle = "#40374d";
        ctx.beginPath();
        ctx.roundRect(px, py, barWidth, barHeight, 8);
        ctx.fill();

        // Remaining health
        if (health > 0) {
            ctx.fillStyle = color;
            ctx.beginPath();

            ctx.roundRect(
                px,
                py,
                barWidth * (health / 100),
                barHeight,
                8
            );

            ctx.fill();
        }

        // HP numbers
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 11px Arial";

        ctx.fillText(
            health + "/100 HP",
            px + barWidth / 2,
            py + 12
        );
    }

    drawHealthBar(
        20, 85,
        "Cherry Girl",
        cherryGirl.health,
        "#ed8eb4"
    );

    drawHealthBar(
        canvas.width - 200, 85,
        "Cherry Boy",
        cherryBoy.health,
        "#83bd91"
    );

    ctx.restore();
}
function update() {
    if (!dialogueActive || dialogueFading || gameCompleted) {
    playDialogueSound(false, false);
}
       if (gameCompleted) {
    drawFinalScene();

    document.getElementById("finalButtons").style.display = "flex";

    requestAnimationFrame(update);
    return;
}
    // Detect Venus Boss defeat
if (
    bossBattleActive &&
    boss.health <= 0 &&
    !bossDefeated
) {
    boss.health = 0;
    bossDefeated = true;
    bossDefeatSound.currentTime = 0;
bossDefeatSound.play().catch(() => {});
    bossDeathStart = performance.now();

    bossAttackState = "defeated";

    bossThorns.length = 0;
    bossVines.length = 0;
    thrownKnives.length = 0;
    stickyBombs.length = 0;

    groundSlam = null;
    bossStunnedUntil = 0;

    boyCombatState = "idle";
    girlCombatState = "idle";

    moveLeft = false;
    moveRight = false;
}

// Venus Boss defeat animation
if (bossDefeated && !finalCherryReleased) {

    const deathElapsed =
        performance.now() - bossDeathStart;

    const shakeDuration = 500;

    if (deathElapsed < shakeDuration) {

        boss.y = 60 +
            Math.sin(deathElapsed / 25) * 6;

    } else {

        const sinkProgress = Math.min(
            (deathElapsed - shakeDuration) /
            (bossDeathDuration - shakeDuration),
            1
        );

        boss.y = 60 + sinkProgress * 340;
    }

    if (deathElapsed >= bossDeathDuration) {

        boss.visible = false;
        finalCherryReleased = true;
        lastCherryPromptStart = performance.now();
        // Release the stolen cherry
finalCherry.x = boss.x + boss.width / 2 - 20;
finalCherry.y = 330;
finalCherry.visible = true;
        groundShaking = false;
    }
}
// Collect the final cherry
if (
    currentLevel === 3 &&
    bossDefeated &&
    finalCherryReleased &&
    finalCherry.visible &&
    !finalCherryCollected
) {

    if (
        x + 80 > finalCherry.x &&
        x < finalCherry.x + 40 &&
        y + 100 > finalCherry.y &&
        y < finalCherry.y + 40
    ) {

        finalCherryCollected = true;
        finalCherry.visible = false;

        score = 6;
        cherryVictorySound.currentTime = 0;
cherryVictorySound.play().catch(() => {});

        moveLeft = false;
        moveRight = false;

        // Prepare the twins' reunion
        twinsReuniting = true;
        twinsReunionStart = performance.now();
    }
}
// Bring the cherry twins back together
if (twinsReuniting) {

    // Stop player movement
    moveLeft = false;
    moveRight = false;
    velocityY = 0;

    y = 300;

    // Wake Cherry Boy up
    boyKnockedOut = false;

    cherryBoy.health = Math.max(
        1, cherryBoy.health
    );

    cherryBoy.y = 300;
    cherryBoy.velocityY = 0;

    // Walk towards Cherry Girl
    const reunionTarget = x + 65;
    const reunionDistance =
        reunionTarget - cherryBoy.x;

    if (Math.abs(reunionDistance) > 4) {

        boyCombatState = "run";

        cherryBoy.facingRight =
            reunionDistance > 0;

        cherryBoy.x +=
            Math.sign(reunionDistance) *
            Math.min(4, Math.abs(reunionDistance));

    } else {

        cherryBoy.x = reunionTarget;
        // Start reunion once the twins meet
if (!reunionAnimating && !reunionAnimationDone) {

    reunionAnimating = true;
    reunionAnimationStart = performance.now();
    twinsRejoinSound.currentTime = 0;
twinsRejoinSound.play().catch(() => {});
}
        boyCombatState = "idle";

        cherryBoy.facingRight = false;
        facingRight = true;
    }
}
// Finish the cherry twins reunion
if (
    reunionAnimating &&
    performance.now() - reunionAnimationStart >=
        reunionAnimationDuration
) {

    reunionAnimating = false;
    reunionAnimationDone = true;
    twinsReuniting = false;

    bossBattleActive = false;
    bossCutsceneActive = false;

    twinsSplitting = false;
    twinsSplitDone = false;

    moveLeft = false;
    moveRight = false;
    velocityY = 0;

    y = 300;
    facingRight = true;
// Start the final conversation
if (!finalDialogueStarted) {

    finalDialogueStarted = true;
    finalDialogueActive = true;

    dialogueActive = true;
    dialogueIndex = 0;
    dialogueStart = performance.now();
    dialogueFading = false;

    moveLeft = false;
    moveRight = false;
}
    
}
    // Check if either twin has been defeated
if (bossBattleActive && boss.health > 0) {

    // Cherry Boy is knocked out
    if (cherryBoy.health <= 0) {

        boyKnockedOut = true;
        boyCombatState = "idle";
    }

    // Cherry Girl loses the battle
    if (cherryGirl.health <= 0) {

        bossBattleLost = true;
        bossDefeatTime = performance.now();

        bossBattleActive = false;
        bossAttackState = "idle";

        moveRight = false;
        moveLeft = false;
        velocityY = 0;

        // Clear all active attacks
        bossThorns.length = 0;
        bossVines.length = 0;
        thrownKnives.length = 0;
        stickyBombs.length = 0;

        groundSlam = null;
    }
}
    // Update ground slam attack
if (groundSlam !== null) {

    const slamNow = performance.now();

    const slamElapsed =
        slamNow - groundSlam.startTime;

    if (
        !bossBattleActive ||
        boss.health <= 0 ||
        slamNow < bossStunnedUntil
    ) {
        groundSlam = null;

    } else if (slamElapsed < slamWarningDuration) {

        groundSlam.phase = "warning";

    } else if (
        slamElapsed <
        slamWarningDuration + slamImpactDuration
    ) {
        groundSlam.phase = "impact";
        // Apply damage when the giant vine lands
if (slamElapsed >= slamWarningDuration + 100) {

    const slamLeft = groundSlam.x;
    const slamRight = slamLeft + groundSlam.width;

    // Damage Cherry Girl
    if (
        !groundSlam.hitGirl &&
        x + 80 > slamLeft &&
        x < slamRight &&
        slamNow - girlLastHit >= hitInvincibility
    ) {
        cherryGirl.health = Math.max(
            0, cherryGirl.health - slamDamage
        );

        girlLastHit = slamNow;
        groundSlam.hitGirl = true;
    }

    // Damage Cherry Boy
    if (
        !groundSlam.hitBoy &&
        cherryBoy.x + 80 > slamLeft &&
        cherryBoy.x < slamRight &&
        slamNow - boyLastHit >= hitInvincibility
    ) {
        cherryBoy.health = Math.max(
            0, cherryBoy.health - slamDamage
        );

        boyLastHit = slamNow;
        groundSlam.hitBoy = true;
    }
}
        // Apply damage when the giant vine lands
if (slamElapsed >= slamWarningDuration + 100) {

    const slamLeft = groundSlam.x;
    const slamRight = slamLeft + groundSlam.width;

    // Damage Cherry Girl
    if (
        !groundSlam.hitGirl &&
        x + 80 > slamLeft &&
        x < slamRight &&
        slamNow - girlLastHit >= hitInvincibility
    ) {
        cherryGirl.health = Math.max(
            0, cherryGirl.health - slamDamage
        );

        girlLastHit = slamNow;
        groundSlam.hitGirl = true;
    }

    // Damage Cherry Boy
    if (
        !groundSlam.hitBoy &&
        cherryBoy.x + 80 > slamLeft &&
        cherryBoy.x < slamRight &&
        slamNow - boyLastHit >= hitInvincibility
    ) {
        cherryBoy.health = Math.max(
            0, cherryBoy.health - slamDamage
        );

        boyLastHit = slamNow;
        groundSlam.hitBoy = true;
    }
}

    } else if (
        slamElapsed <
        slamWarningDuration +
        slamImpactDuration +
        slamRecoveryDuration
    ) {
        groundSlam.phase = "recovery";

    } else {
        groundSlam = null;
    }
}
    // Move the boss vine attacks
for (let i = bossVines.length - 1; i >= 0; i--) {

    const vine = bossVines[i];

    vine.x += vine.speed;
// Check vine collision with both twins
const vineHitTime = performance.now();
const vineTop = vine.y - 24;
const vineBottom = vine.y + 12;

// Cherry Girl collision
if (
    bossBattleActive &&
    x + 80 > vine.x &&
    x < vine.x + vine.width &&
    y + 100 > vineTop &&
    y < vineBottom &&
    vineHitTime - girlLastHit >= hitInvincibility
) {
    cherryGirl.health = Math.max(
        0, cherryGirl.health - vineDamage
    );

    girlLastHit = vineHitTime;
}

// Cherry Boy collision
if (
    bossBattleActive &&
    cherryBoy.x + 80 > vine.x &&
    cherryBoy.x < vine.x + vine.width &&
    cherryBoy.y + 100 > vineTop &&
    cherryBoy.y < vineBottom &&
    vineHitTime - boyLastHit >= hitInvincibility
) {
    cherryBoy.health = Math.max(
        0, cherryBoy.health - vineDamage
    );

    boyLastHit = vineHitTime;
}
    // Remove vines outside the world
    if (
        vine.x + vine.width < -100 ||
        vine.x > worldWidth + 100
    ) {
        bossVines.splice(i, 1);
    }
}
    // Move the boss thorn projectiles
for (let i = bossThorns.length - 1; i >= 0; i--) {

    const thorn = bossThorns[i];

    thorn.x += thorn.speed;
    // Check if a thorn hits either twin
const hitTime = performance.now();

// Cherry Girl collision
if (
    bossBattleActive &&
    thorn.x > x &&
    thorn.x < x + 80 &&
    thorn.y > y &&
    thorn.y < y + 100 &&
    hitTime - girlLastHit >= hitInvincibility
) {
    cherryGirl.health = Math.max(
        0, cherryGirl.health - thornDamage
    );

    girlLastHit = hitTime;

    bossThorns.splice(i, 1);
    continue;
}

// Cherry Boy collision
if (
    bossBattleActive &&
    thorn.x > cherryBoy.x &&
    thorn.x < cherryBoy.x + 80 &&
    thorn.y > cherryBoy.y &&
    thorn.y < cherryBoy.y + 100 &&
    hitTime - boyLastHit >= hitInvincibility
) {
    cherryBoy.health = Math.max(
        0, cherryBoy.health - thornDamage
    );

    boyLastHit = hitTime;

    bossThorns.splice(i, 1);
    continue;
}

    // Remove thorns outside the world
    if (thorn.x < -100 ||
        thorn.x > worldWidth + 100) {

        bossThorns.splice(i, 1);
    }
}
    // Venus Boss attack system
if (bossBattleActive && boss.health > 0) {
    const now = performance.now();

    if (now < bossStunnedUntil) {
        bossAttackState = "stunned";
        bossLastAttack = now;

    } else if (bossAttackState === "stunned") {
        bossAttackState = "idle";

    } else if (bossAttackState === "idle") {

        if (now - bossLastAttack >= bossAttackCooldown) {

            const attacks = ["vine", "thorn", "slam"];

            bossAttackState = attacks[
                Math.floor(Math.random() * attacks.length)
            ];

            bossAttackStart = now;
            // Prepare ground slam attack
if (bossAttackState === "slam") {

    groundSlam = {
        x: x + 40 - slamWidth / 2,
        y: 400,
        width: slamWidth,
        startTime: now,
        phase: "warning",
        hitGirl: false,
        hitBoy: false
    };
}
            // Launch vine whip
if (bossAttackState === "vine") {

    bossVines.push({
        x: boss.x + boss.width / 2,
        y: 375,
        width: 160,
        height: 25,
        speed: x < boss.x ? -10 : 10
    });
}
            // Launch thorn projectiles
if (bossAttackState === "thorn") {
    for (let i = 0; i < 3; i++) {
        bossThorns.push({
            x: boss.x + boss.width / 2,
            y: boss.y + 100 + i * 65,
            speed: x < boss.x ? -8 : 8,
            active: true
        });
    }
}
        }

    } else if (now - bossAttackStart >= 1500) {

        bossAttackState = "idle";
        bossLastAttack = now;
    }
}
    // Show combat buttons only during the boss battle
const showCombatButtons =
    currentLevel === 3 &&
    bossBattleActive &&
    !dialogueActive &&
    boss.health > 0;

document.getElementById("knifeBtn").style.display =
    showCombatButtons ? "inline-block" : "none";
    // Attack button cooldown indicators
if (showCombatButtons) {
    const now = performance.now();

    const knifeRemaining = Math.max(
        0, knifeCooldown - (now - lastKnifeThrow)
    );

    const bombRemaining = Math.max(
        0, bombCooldown - (now - lastBombThrow)
    );

    knifeBtn.disabled = knifeRemaining > 0;
    bombBtn.disabled = bombRemaining > 0;

    knifeBtn.style.opacity = knifeRemaining > 0 ? "0.5" : "1";
    bombBtn.style.opacity = bombRemaining > 0 ? "0.5" : "1";

    const knifeText = knifeRemaining > 0
    ? "🗡️ " + (knifeRemaining / 1000).toFixed(1) + "s"
    : "🗡️ Knives";

const bombText = bombRemaining > 0
    ? "🍒 " + (bombRemaining / 1000).toFixed(1) + "s"
    : "🍒 Bomb";

if (knifeBtn.textContent !== knifeText) {
    knifeBtn.textContent = knifeText;
}

if (bombBtn.textContent !== bombText) {
        bombBtn.textContent = bombText;
}
}

document.getElementById("bombBtn").style.display =
    showCombatButtons ? "inline-block" : "none";
    // Cherry Girl's flying knives
for (let i = thrownKnives.length - 1; i >= 0; i--) {
    const knife = thrownKnives[i];

    knife.x += knife.speed;

    if (
        boss.visible &&
        knife.x >= boss.x &&
        knife.x <= boss.x + boss.width &&
        knife.y >= boss.y &&
        knife.y <= boss.y + boss.height
    ) {
        boss.health = Math.max(0, boss.health - knifeDamage);
        bossHitSound.currentTime = 0;
bossHitSound.play().catch(() => {});
        thrownKnives.splice(i, 1);

    } else if (knife.x < 0 || knife.x > worldWidth) {
        thrownKnives.splice(i, 1);
    }
}

// Sticky cherry bombs
for (let i = stickyBombs.length - 1; i >= 0; i--) {
    const bomb = stickyBombs[i];

    bomb.x += bomb.speed;
    bomb.velocityY += 0.25;
    bomb.y += bomb.velocityY;

    if (
        boss.visible &&
        bomb.x >= boss.x &&
        bomb.x <= boss.x + boss.width &&
        bomb.y >= boss.y &&
        bomb.y <= boss.y + boss.height
    ) {
        boss.health = Math.max(0, boss.health - bombDamage);
        bossStunnedUntil = performance.now() + 3000;
        bombSound.currentTime = 0;

        stickyBombs.splice(i, 1);

    } else if (
        bomb.y > 450 ||
        bomb.x < 0 ||
        bomb.x > worldWidth
    ) {
        stickyBombs.splice(i, 1);
    }
}
    if (
    bossBattleActive &&
    boss.health > 0 &&
    cherryBoy.health > 0 &&
    !boyKnockedOut
) {
    const now = performance.now();
    // Cherry Boy automatic vine detection
const approachingVine = bossVines.some(vine => {

    const nextX = vine.x + vine.speed * 12;

    return (
        Math.min(vine.x, nextX) < cherryBoy.x + 90 &&
        Math.max(
            vine.x + vine.width,
            nextX + vine.width
        ) > cherryBoy.x - 10
    );
});

// Automatically jump over approaching vines
if (approachingVine && cherryBoy.y >= 300) {

    cherryBoy.velocityY = -9;
}

// Cherry Boy's independent jump physics
cherryBoy.velocityY += 0.32;
cherryBoy.y += cherryBoy.velocityY;

// Land safely on the ground
if (cherryBoy.y >= 300) {

    cherryBoy.y = 300;
    cherryBoy.velocityY = 0;
}
    const targetX = boss.x - 90;
    const distance = targetX - cherryBoy.x;

    if (boyCombatState === "attack") {
        if (now - boyCombatStart >= 600) {
            boyCombatState = "idle";
        }

    } else if (Math.abs(distance) > 12) {
        boyCombatState = "run";
        cherryBoy.facingRight = distance > 0;

        cherryBoy.x += Math.sign(distance) *
            Math.min(boyRunSpeed, Math.abs(distance));

    } else if (now - boyLastAttack >= boyAttackCooldown) {
        boyCombatState = "attack";
        boyCombatStart = now;
        boyLastAttack = now;
        swordSound.currentTime = 0;
swordSound.play().catch(() => {});

        boss.health = Math.max(
            0, boss.health - boyAttackDamage
        );

    } else {
        boyCombatState = "idle";
    }
}
    if (
    groundShaking &&
    !bossAppearing &&
    !boss.visible &&
    performance.now() - groundShakeStart >= 1800
) {
    bossAppearing = true;
    bossAppearanceStart = performance.now();
bossRoarSound.currentTime = 0;
bossRoarSound.play().catch(() => {});
    boss.visible = true;
    boss.x = x + 180;
    boss.y = 400;
}

if (bossAppearing) {
    const elapsed = performance.now() - bossAppearanceStart;
    const progress = Math.min(1, elapsed / 2200);

    const smooth = progress * progress * (3 - 2 * progress);

    boss.y = 400 - boss.height * smooth;

if (progress >= 1) {
    bossAppearing = false;

    if (!twinsSplitDone && !twinsSplitting) {
        twinsSplitting = true;
        twinsSplitStart = performance.now();
        twinsSplitSound.currentTime = 0;
twinsSplitSound.play().catch(() => {});

        moveLeft = false;
        moveRight = false;
    }
}
}
    if (
    bossCutsceneActive &&
    bossCutsceneStage === 3 &&
    !groundShaking &&
    performance.now() - cherryStolenTime >= 3000
) {
    groundShaking = true;
    groundShakeStart = performance.now();
    groundShakeSound.currentTime = 0;
groundShakeSound.play().catch(() => {});

    canvas.animate(
        [
            { transform: "translate(0, 0)" },
            { transform: "translate(-5px, 3px)" },
            { transform: "translate(5px, -3px)" },
            { transform: "translate(-4px, -2px)" },
            { transform: "translate(0, 0)" }
        ],
        {
            duration: 150,
            iterations: 12
        }
    );
}
    const time = performance.now();
    if (transforming) {
    const elapsed = performance.now() - transformationStart;

    if (elapsed >= fadeStart) {
        currentLevel = 2;
        if (!blueberryEntering && !blueberryEntranceDone) {
            score = 0;
    x = 50;
    y = 300;
    cameraX = 0;
    velocityY = 0;

    moveLeft = false;
    moveRight = false;
    facingRight = true;

    blueberryEntering = true;
    portalSound.currentTime = 0;
portalSound.play().catch(() => {});
}

        fadeOpacity = Math.max(
            0,
            1 - (elapsed - fadeStart) / fadeDuration
        );
    }
}
    if ((moveRight || moveLeft) && velocityY === 0) {
    walkTime = walkTime + 0.2;
    frameTimer++;

if (frameTimer >= 8) {
    walkFrame = (walkFrame + 1) % 4;
    frameTimer = 0;
}
    bounce = Math.abs(Math.sin(walkTime)) * 5;
} else {
      bounce = 0;
}
if (dialogueActive) {
    moveLeft = false;
    moveRight = false;
    velocityY = 0;

} else if (bossCutsceneActive) {
    const elapsed = performance.now() - bossCutsceneStart;

    moveLeft = false;
    moveRight = false;
    facingRight = true;

    if (bossCutsceneStage >= 3) {
    moveRight = false;
    moveLeft = false;

} else if (elapsed < 1800) {
    bossCutsceneStage = 0;
    } else if (
    bossCutsceneStage < 2 &&
    x + 110 < finalCherry.x
) {
    bossCutsceneStage = 1;
    moveRight = true;
    x += 2.5;

} else {
    bossCutsceneStage = 2;
    moveRight = false;

    if (finalCherry.visible) {
       finalCherry.x += 35;
finalCherry.y -= 8;

       if (
    finalCherry.x - cameraX > canvas.width + 50 ||
    finalCherry.y < -50
) {
            finalCherry.visible = false;
            bossCutsceneStage = 3;
            cherryStolenTime = performance.now();
        }
    } else {
        bossCutsceneStage = 3;
    }
}

} else if (cherryEntering) {
    moveLeft = false;
    moveRight = true;
    facingRight = true;

    x += 2;

    if (x >= 140) {
        cherryEntranceOpacity = Math.max(
            0, cherryEntranceOpacity - 0.035
        );
    }

    if (x >= 220) {
    cherryEntering = false;
    cherryEntranceDone = true;
    moveRight = false;
    cherryEntranceOpacity = 0;

    if (!dialogueFinished) {
        dialogueActive = true;
        dialogueIndex = 0;
        dialogueStart = performance.now();
    }
}

} else if (blueberryEntering) {
    moveLeft = false;
    moveRight = true;
    facingRight = true;

   if (fadeOpacity === 0) {
    x += 2;

    portalScale = 1;
    portalOpacity = 1;
    enteringPortal = false;
    transforming = false;
}
if (x >= 140) {
    entrancePortalOpacity = Math.max(
        0,
        entrancePortalOpacity - 0.035
    );
}
    if (x >= 220) {
        blueberryEntering = false;
        blueberryEntranceDone = true;
        moveRight = false;
        entrancePortalOpacity = 0;
    }
} else if (
    currentLevel === 2 &&
    score === 6 &&
    x + 40 >= 1550 &&
    y >= 300
) {
    moveLeft = false;
    moveRight = x < blueberryPortal.x + 10;
    facingRight = true;

    x = Math.min(x + 3, blueberryPortal.x + 10);
} else if (currentLevel === 1 && score === 6) {
    moveLeft = false;
    moveRight = x < portal.x + 10;
    facingRight = true;
    x = Math.min(x + 3, portal.x + 10);
} else {
    if (moveRight) {
       x = x + (currentLevel === 1 ? 8 : speed);
        facingRight = true;
    }

    if (moveLeft) {
        x = x - (currentLevel === 1 ? 8 : speed);
        facingRight = false;
    }
}
x = Math.max(0, Math.min(x, worldWidth - 80));

cameraX = Math.max(0, Math.min(
    x - canvas.width / 2 + 40,
    worldWidth - canvas.width
));
    velocityY = velocityY + gravity;
    y = y + velocityY;
    if (currentLevel === 1 && y < 20) {
    y = 20;
    velocityY = 0.01;
}
    if (currentLevel === 1) {
    if (
    velocityY > 0 &&
    x + 80 > platform.x &&
    x < platform.x + platform.width &&
    y + 100 >= platform.y &&
    y + 100 - velocityY <= platform.y
) {
    y = platform.y - 100;
    velocityY = 0;
}

if (
    velocityY > 0 &&
    x + 80 > platform2.x &&
    x < platform2.x + platform2.width &&
    y + 100 >= platform2.y &&
    y + 100 - velocityY <= platform2.y
) {
    y = platform2.y - 100;
    velocityY = 0;
}
if (
    velocityY > 0 &&
    x + 80 > platform3.x &&
    x < platform3.x + platform3.width &&
    y + 100 >= platform3.y &&
    y + 100 - velocityY <= platform3.y
) {
    y = platform3.y - 100;
    velocityY = 0;
}
for (const p of [platform4, platform5, platform6]) {
    if (
        velocityY > 0 &&
        x + 80 > p.x &&
        x < p.x + p.width &&
        y + 100 >= p.y &&
        y + 100 - velocityY <= p.y
    ) {
        y = p.y - 100;
        velocityY = 0;
    }
}
}
if (currentLevel === 3 && y === 300 && !dialogueActive) {
    const nearFlytrap = flytraps.some(trap =>
        x + 90 > trap.x &&
        x - 10 < trap.x + trap.width
    );

    if (!nearFlytrap) {
        lastSafeX = x;
    }
}
if (currentLevel === 3) {
    standingOnFlytrap = null;

    for (const trap of flytraps) {
        if (
            velocityY >= 0 &&
            x + 80 > trap.x &&
            x < trap.x + trap.width &&
            y + 100 >= trap.y &&
            y + 100 - velocityY <= trap.y
        ) {
            y = trap.y - 100;
            velocityY = 0;
            standingOnFlytrap = trap;
            if (trap.frame === 2 || trap.frame === 3) {
    x = lastSafeX;
    y = 300;
    velocityY = 0;
    standingOnFlytrap = null;
    moveLeft = false;
    moveRight = false;
    break;
}
        }
    }
}
  if (currentLevel === 1 || currentLevel === 3 ||
    x + 40 < 300 || x + 40 >= 1550) {
    if (y >= 300) {
        y = 300;
        velocityY = 0;
    }
} else {
    for (const pad of lilyPads) {
        const surface = pad.surfaceY ?? pad.y;

        if (
            velocityY >= 0 &&
            x + 80 > pad.x &&
            x < pad.x + pad.width &&
            y + 100 >= surface &&
            y + 100 - velocityY <= surface
        ) {
           if (standingOnLilyPad !== pad) {
    pad.sinkVelocity = 2.5;
    lilyPadSound.currentTime = 0;
lilyPadSound.play().catch(() => {});
    pad.ripple = 1;
}

standingOnLilyPad = pad;

y = surface - 100;
velocityY = 0;
        }
    }

    if (y > 450) {
        waterFallSound.currentTime = 0;
waterFallSound.play().catch(() => {});
        x = 220;
        y = 300;
        velocityY = 0;
    }
}
if (
    !berry.collected &&
    x + 80 > berry.x &&
    x < berry.x + 40 &&
    y + 100 > berry.y &&
    y < berry.y + 40
) {
    berry.collected = true;
    score = score + 1;
}
if (
    !berry2.collected &&
    x + 80 > berry2.x &&
    x < berry2.x + 40 &&
    y + 100 > berry2.y &&
    y < berry2.y + 40
) {
    berry2.collected = true;
    score = score + 1;
}
if (
    !berry3.collected &&
    x + 80 > berry3.x &&
    x < berry3.x + 40 &&
    y + 100 > berry3.y &&
    y < berry3.y + 40
) {
    berry3.collected = true;
    score = score + 1;
}
for (const berry of [berry4, berry5, berry6]) {
    if (
        !berry.collected &&
        x + 80 > berry.x &&
        x < berry.x + 40 &&
        y + 100 > berry.y &&
        y < berry.y + 40
    ) {
        berry.collected = true;
        score++;
    }
}
if (currentLevel === 2) {
    for (const berry of blueberries) {
        const floatY = Math.sin(
            performance.now() / 500 + berry.x
        ) * 5;
if (currentLevel === 3 && !dialogueActive) {
    for (const cherry of cherries) {
        const floatY = Math.sin(
            performance.now() / 500 + cherry.x
        ) * 5;

        if (
            !cherry.collected &&
            x + 80 > cherry.x &&
            x < cherry.x + 40 &&
            y + 100 > cherry.y + floatY &&
            y < cherry.y + floatY + 40
        ) {
            cherry.collected = true;
            score++;
        }
    }

    if (
        score === 5 &&
        !bossDialogueStarted &&
        x >= 1260 &&
        y >= 300
    ) {
        bossDialogueStarted = true;
        bossDialogueActive = true;
        dialogueActive = true;
        dialogueIndex = 0;
        dialogueStart = performance.now();
        dialogueFading = false;

        moveLeft = false;
        moveRight = false;
    }
}
    }
        const floatY = Math.sin(
            performance.now() / 500 + cherry.x
        ) * 5;

        if (
            !cherry.collected &&
            x + 80 > cherry.x &&
            x < cherry.x + 40 &&
            y + 100 > cherry.y + floatY &&
            y < cherry.y + floatY + 40
        ) {
            cherry.collected = true;
            score++;
        }
    }

    if (
        score === 5 &&
        !bossDialogueStarted &&
        x >= 1260 &&
        y >= 300
    ) {
        bossDialogueStarted = true;
        bossDialogueActive = true;
        dialogueActive = true;
        dialogueIndex = 0;
        dialogueStart = performance.now();
        dialogueFading = false;

        moveLeft = false;
        moveRight = false;
    }
}
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const sky = ctx.createLinearGradient(0, 0, 0, 400);

sky.addColorStop(0,
    currentLevel === 3 ? "#15152f" :
    currentLevel === 2 ? "#c9dcff" :
    "#c9e7ff"
);

sky.addColorStop(0.5,
    currentLevel === 3 ? "#303052" :
    currentLevel === 2 ? "#e5ddfa" :
    "#ffe4ef"
);

sky.addColorStop(1,
    currentLevel === 3 ? "#655078" :
    currentLevel === 2 ? "#f2edff" :
    "#fff5d6"
);

ctx.fillStyle = sky;
ctx.fillRect(0, 0, canvas.width, 400);
// Level 3 moon and stars
if (currentLevel === 3) {
    ctx.save();

    for (let i = 0; i < 65; i++) {
        const starX = (i * 137 + 23) % 800;
        const starY = (i * 79 + 15) % 280;

        ctx.globalAlpha =
            0.6 + Math.sin(performance.now() / 500 + i) * 0.3;

        ctx.fillStyle = "#fff5d6";

        ctx.beginPath();
        ctx.arc(starX, starY, 1 + i % 2, 0, Math.PI * 2);
        ctx.fill();
    }

    // Glowing moon
    ctx.globalAlpha = 1;
    ctx.shadowColor = "#fff5d6";
    ctx.shadowBlur = 25;
    ctx.fillStyle = "#fff5d6";

    ctx.beginPath();
    ctx.arc(680, 85, 38, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

cloudX += 0.3;
cloudX2 += 0.2;

if (cloudX > 850) cloudX = -120;
if (cloudX2 > 850) cloudX2 = -120;

ctx.fillStyle = "rgba(255, 255, 255, 0.85)";

ctx.beginPath();
ctx.arc(cloudX, 80, 25, 0, Math.PI * 2);
ctx.arc(cloudX + 30, 65, 35, 0, Math.PI * 2);
ctx.arc(cloudX + 65, 80, 25, 0, Math.PI * 2);
ctx.fill();

ctx.beginPath();
ctx.arc(cloudX2, 65, 25, 0, Math.PI * 2);
ctx.arc(cloudX2 + 30, 50, 35, 0, Math.PI * 2);
ctx.arc(cloudX2 + 65, 65, 25, 0, Math.PI * 2);
ctx.fill();
  // Background hills
ctx.fillStyle =
    currentLevel === 3 ? "#45405f" :
    currentLevel === 2 ? "#c8c3e9" :
    "#dce8c9";

ctx.beginPath();
ctx.moveTo(0, 400);
ctx.quadraticCurveTo(100, 180, 280, 400);
ctx.quadraticCurveTo(440, 130, 620, 400);
ctx.quadraticCurveTo(730, 210, 800, 320);
ctx.lineTo(800, 400);
ctx.closePath();
ctx.fill();

// Front hills
ctx.fillStyle =
    currentLevel === 3 ? "#34334f" :
    currentLevel === 2 ? "#a9c6e0" :
    "#c3dfb5";

ctx.beginPath();
ctx.moveTo(0, 400);
ctx.quadraticCurveTo(180, 260, 360, 400);
ctx.quadraticCurveTo(580, 240, 800, 400);
ctx.closePath();
ctx.fill();
const grass = ctx.createLinearGradient(0, 400, 0, 450);

grass.addColorStop(0,
    currentLevel === 3 ? "#647b73" :
    currentLevel === 2 ? "#b9dfce" :
    "#c4e8a5"
);

grass.addColorStop(0.5,
    currentLevel === 3 ? "#465f59" :
    currentLevel === 2 ? "#a0cfc0" :
    "#a8d5a2"
);

grass.addColorStop(1,
    currentLevel === 3 ? "#304841" :
    currentLevel === 2 ? "#83b7aa" :
    "#79b981"
);
ctx.fillStyle = grass;
ctx.fillRect(0, 400, 800, 50);
ctx.fillStyle = currentLevel === 1 ? "#8bc77c" : "#8ebfb3";

for (let i = 0; i < 800; i += 20) {
    ctx.beginPath();
    ctx.moveTo(i, 405);
    ctx.quadraticCurveTo(i - 8, 390, i - 5, 386);
    ctx.quadraticCurveTo(i + 2, 391, i + 3, 405);
    ctx.quadraticCurveTo(i + 7, 389, i + 12, 388);
    ctx.quadraticCurveTo(i + 13, 398, i + 8, 405);
    ctx.closePath();
    ctx.fill();
}
for (let i = 30; i < 800; i += 65) {
    let flowerY = 420 + Math.sin(i) * 8;

    ctx.fillStyle = "#659e68";
    ctx.fillRect(i - 1, flowerY, 2, 12);

   ctx.fillStyle =
    currentLevel === 3
        ? (i % 2 === 0 ? "#e89bb5" : "#fff0c2")
        : currentLevel === 2
        ? (i % 2 === 0 ? "#a59ad9" : "#fff5ff")
        : (i % 2 === 0 ? "#f7a9c5" : "#fffaf0");

    for (let p = 0; p < 5; p++) {
        let angle = p * Math.PI * 2 / 5;

        ctx.beginPath();
        ctx.arc(
            i + Math.cos(angle) * 5,
            flowerY + Math.sin(angle) * 5,
            4, 0, Math.PI * 2
        );
        ctx.fill();
    }

    ctx.fillStyle = "#f6d36b";
    ctx.beginPath();
    ctx.arc(i, flowerY, 3, 0, Math.PI * 2);
    ctx.fill();
}
ctx.save();
ctx.translate(-cameraX, 0);
// Ground slam screen shake
if (
    groundSlam !== null &&
    groundSlam.phase === "impact"
) {
    const shakeElapsed =
        performance.now() -
        groundSlam.startTime -
        slamWarningDuration - 100;

    if (shakeElapsed >= 0 && shakeElapsed < 200) {

        const strength =
            8 * (1 - shakeElapsed / 200);

        const shakeX =
            (Math.random() - 0.5) * strength * 2;

        const shakeY =
            (Math.random() - 0.5) * strength * 2;

        ctx.translate(shakeX, shakeY);
    }
}
// Draw ground slam warning
if (
    groundSlam !== null &&
    groundSlam.phase === "warning"
) {
    ctx.save();

    const pulse =
        0.4 + Math.sin(performance.now() / 65) * 0.25;

    const centerX =
        groundSlam.x + groundSlam.width / 2;

    // Glowing red danger zone
    ctx.globalAlpha = pulse;
    ctx.fillStyle = "#ff5268";
    ctx.shadowColor = "#ff5268";
    ctx.shadowBlur = 25;

    ctx.beginPath();
    ctx.ellipse(
        centerX,
        395,
        groundSlam.width / 2,
        12,
        0,
        0,
        Math.PI * 2
    );
    ctx.fill();

    // Warning outline
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#ff8395";
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 5]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Warning symbol
    ctx.font = "bold 35px Arial";
    ctx.textAlign = "center";
    ctx.fillStyle = "#ff8395";
    ctx.fillText("!", centerX, 270);

    ctx.restore();
}
// Draw animated Venus Boss vines
for (const vine of bossVines) {

    ctx.save();

    const waveTime = performance.now() / 100;

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Wavy vine shape
    ctx.beginPath();

    for (let j = 0; j <= vine.width; j += 5) {

        const waveY =
            Math.sin(j / 15 + waveTime) * 5;

        if (j === 0) {
            ctx.moveTo(vine.x + j, vine.y + waveY);
        } else {
            ctx.lineTo(vine.x + j, vine.y + waveY);
        }
    }

    // Dark green outline
    ctx.strokeStyle = "#294f38";
    ctx.lineWidth = 19;
    ctx.stroke();

    // Green vine body
    ctx.strokeStyle = "#79a65d";
    ctx.lineWidth = 12;
    ctx.stroke();

    // Sharp thorns along the vine
    for (let j = 10; j < vine.width; j += 20) {

        const thornX = vine.x + j;

        const thornY = vine.y +
            Math.sin(j / 15 + waveTime) * 5;

        ctx.fillStyle = "#b0c779";
        ctx.strokeStyle = "#416c40";
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.moveTo(thornX - 6, thornY);
        ctx.lineTo(thornX - 3, thornY - 19);
        ctx.lineTo(thornX + 9, thornY);
        ctx.closePath();

        ctx.fill();
        ctx.stroke();
    }

    ctx.restore();
}
// Draw Venus Boss thorn projectiles
for (const thorn of bossThorns) {

    ctx.save();

    ctx.translate(thorn.x, thorn.y);

    if (thorn.speed > 0) {
        ctx.scale(-1, 1);
    }

    // Thorn glow
    ctx.shadowColor = "#a4c775";
    ctx.shadowBlur = 8;

    // Sharp thorn shape
    ctx.fillStyle = "#a4c775";
    ctx.strokeStyle = "#416c40";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(-22, 0);
    ctx.lineTo(14, -9);
    ctx.lineTo(7, 0);
    ctx.lineTo(14, 9);
    ctx.closePath();

    ctx.fill();
    ctx.stroke();

    // Speed trails
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(164, 199, 117, 0.5)";

    ctx.beginPath();
    ctx.moveTo(20, -5);
    ctx.lineTo(38, -5);
    ctx.moveTo(20, 5);
    ctx.lineTo(32, 5);
    ctx.stroke();

    ctx.restore();
}
// Draw flying purple knives
for (const knife of thrownKnives) {
    ctx.save();
    ctx.translate(knife.x, knife.y);

    if (knife.speed < 0) {
        ctx.scale(-1, 1);
    }

    ctx.shadowColor = "#c084fc";
    ctx.shadowBlur = 12;

    ctx.fillStyle = "#b879f2";
    ctx.beginPath();
    ctx.moveTo(-12, -5);
    ctx.lineTo(20, 0);
    ctx.lineTo(-12, 5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#633b91";
    ctx.fillRect(-20, -3, 10, 6);

    ctx.restore();
}

// Draw flying sticky cherry bombs
for (const bomb of stickyBombs) {
    ctx.save();

    ctx.shadowColor = "#ff477e";
    ctx.shadowBlur = 15;

    ctx.drawImage(
        cherryCollectible,
        bomb.x - 18,
        bomb.y - 18,
        36,
        36
    );

    ctx.restore();
}
if (currentLevel === 2) {
    const water = ctx.createLinearGradient(0, 390, 0, 450);

    water.addColorStop(0, "#b8e5f5");
    water.addColorStop(0.5, "#9ed4e8");
    water.addColorStop(1, "#80b6d4");

    ctx.fillStyle = water;
    ctx.fillRect(300, 390, 1250, 60);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
ctx.lineWidth = 2;

for (let i = 0; i < 45; i++) {
    const rippleX = 320 + i * 27;
    const rippleY = 405 + (i % 3) * 15;

    const wave = Math.sin(
        performance.now() / 600 + i
    ) * 6;

    ctx.beginPath();
    ctx.moveTo(rippleX + wave, rippleY);
    ctx.quadraticCurveTo(
        rippleX + 10 + wave, rippleY - 4,
        rippleX + 20 + wave, rippleY
    );
    ctx.stroke();
}
}
if (currentLevel === 2 && entrancePortalOpacity > 0) {
    ctx.save();
    ctx.globalAlpha = entrancePortalOpacity;

    ctx.shadowColor = "#8494D9";
    ctx.shadowBlur = 20 + Math.sin(performance.now() / 400) * 8;

    const entranceGlow = ctx.createRadialGradient(
        90, 320, 5,
        90, 320, 80
    );

    entranceGlow.addColorStop(0, "#ffffff");
    entranceGlow.addColorStop(0.5, "#c5c9ff");
    entranceGlow.addColorStop(1, "#8494D9");

    ctx.fillStyle = entranceGlow;
    ctx.beginPath();
    ctx.ellipse(90, 320, 50, 80, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#d9d6fa";
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.restore();
}
if (currentLevel === 3 && cherryEntranceOpacity > 0) {
    ctx.save();

    ctx.globalAlpha = cherryEntranceOpacity;
    ctx.shadowColor = "#ff477e";
    ctx.shadowBlur = 20 + Math.sin(performance.now() / 400) * 8;

    const cherryGlow = ctx.createRadialGradient(
        90, 320, 5,
        90, 320, 80
    );

    cherryGlow.addColorStop(0, "#fff0f5");
    cherryGlow.addColorStop(0.5, "#ff7597");
    cherryGlow.addColorStop(1, "#c9184a");

    ctx.fillStyle = cherryGlow;
    ctx.beginPath();
    ctx.ellipse(90, 320, 50, 80, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#ffb3c6";
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.restore();
}
if (currentLevel === 3 &&
    venusFlytrap.complete &&
    venusFlytrap.naturalWidth > 0) {

    for (const trap of flytraps) {
        const phase = (performance.now() + trap.x * 3) % trap.cycle;
const progress = phase / trap.cycle;

let frame = 0;

if (progress < 0.60) {
    frame = 0;
} else if (progress < 0.75) {
    frame = 1;
} else if (progress < 0.95) {
    frame = 2;
} else {
    frame = 3;
}

trap.frame = frame;

        const fw = venusFlytrap.naturalWidth / 4;
        const fh = venusFlytrap.naturalHeight;

        ctx.drawImage(
            venusFlytrap,
            frame * fw, 0, fw, fh,
            trap.x - 15,
            trap.y - 20,
            140,
            400 - trap.y + 20
        );
    }
}
if (currentLevel === 3 &&
    cherryCollectible.complete &&
    cherryCollectible.naturalWidth > 0) {

    for (const cherry of cherries) {
        if (!cherry.collected) {

            const floatY = Math.sin(
                performance.now() / 500 + cherry.x
            ) * 5;

            ctx.save();
            ctx.shadowColor = "#ff7597";
            ctx.shadowBlur = 12;
            ctx.imageSmoothingEnabled = false;

            ctx.drawImage(
                cherryCollectible,
                cherry.x,
                cherry.y + floatY,
                40, 40
            );

            ctx.restore();
        }
    }
}
if (
    currentLevel === 3 &&
    finalCherry.visible &&
    cherryCollectible.complete &&
    cherryCollectible.naturalWidth > 0
) {
    const floatY = Math.sin(performance.now() / 400) * 6;
    if (bossCutsceneActive && bossCutsceneStage === 2) {
        ctx.save();

if (bossDefeated) {
    const wiltProgress = Math.min(
        (performance.now() - bossDeathStart) /
        bossDeathDuration,
        1
    );

    ctx.filter =
        `grayscale(${wiltProgress * 100}%)`;

    ctx.globalAlpha = 1 - wiltProgress * 0.6;
}
ctx.restore();
    ctx.save();

    ctx.strokeStyle = "#345c38";
    ctx.lineWidth = 14;
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(cameraX + canvas.width + 80, 160);

    ctx.bezierCurveTo(
        finalCherry.x + 180, finalCherry.y - 100,
        finalCherry.x + 80, finalCherry.y + 30,
        finalCherry.x + 22, finalCherry.y + floatY + 8
    );

    ctx.stroke();

    ctx.strokeStyle = "#79a85b";
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.restore();
}

    ctx.save();
    ctx.shadowColor = "#ff7597";
    ctx.shadowBlur = 20;
    ctx.imageSmoothingEnabled = false;

    ctx.drawImage(
        cherryCollectible,
        finalCherry.x,
        finalCherry.y + floatY,
        45,
        45
    );

    ctx.restore();
}
if (
    currentLevel === 3 &&
    boss.visible &&
    venusBoss.complete &&
    venusBoss.naturalWidth > 0
) {
    const time = performance.now();

    const breathing = bossAppearing
        ? 0
        : Math.sin(time / 450) * 0.025;

    const bob = bossAppearing
        ? 0
        : Math.sin(time / 600) * 5;

    const drawWidth = boss.width * (1 + breathing);
    const drawHeight = boss.height * (1 + breathing) + bob;

    ctx.save();

    ctx.beginPath();
    ctx.rect(cameraX, 0, canvas.width, 400);
    ctx.clip();

    ctx.imageSmoothingEnabled = false;

    ctx.drawImage(
        venusBoss,
        boss.x + (boss.width - drawWidth) / 2,
        boss.y + boss.height - drawHeight,
        drawWidth,
        drawHeight
    );
// Sticky cherry bomb effect
if (performance.now() < bossStunnedUntil) {
    ctx.save();

    ctx.globalAlpha = 0.75;
    ctx.fillStyle = "#ff7597";
    ctx.shadowColor = "#ff477e";
    ctx.shadowBlur = 15;

    for (let i = 0; i < 8; i++) {
        const gooX = boss.x + 45 + i * 45;
        const gooY = boss.y + 180 +
            Math.sin(i * 2) * 45;

        ctx.beginPath();
        ctx.ellipse(
            gooX, gooY,
            22, 12,
            i * 0.5,
            0, Math.PI * 2
        );
        ctx.fill();
    }

    ctx.restore();
}
    ctx.restore();
}
if (currentLevel === 1 && tulip.complete && tulip.naturalWidth > 0) {
    ctx.drawImage(tulip, 250, 295, 180, 140);
    ctx.drawImage(tulip, 450, 215, 180, 140);
    ctx.drawImage(tulip, 630, 135, 180, 140);
    ctx.drawImage(tulip, 810, 135, 180, 140);
ctx.drawImage(tulip, 990, 215, 180, 140);
ctx.drawImage(tulip, 1170, 295, 180, 140);
}
if (currentLevel === 2 && lilyPad.complete && lilyPad.naturalWidth > 0) {
    for (const pad of lilyPads) {
        pad.sinkVelocity -= pad.sink * 0.035;
pad.sinkVelocity *= 0.90;
pad.sink += pad.sinkVelocity;
        const floatOffset = Math.sin(
            performance.now() / 700 + pad.phase
        ) * 3;

        pad.surfaceY = pad.y + floatOffset + pad.sink;
        if (standingOnLilyPad === pad) {
    if (
        velocityY >= 0 &&
        x + 80 > pad.x &&
        x < pad.x + pad.width
    ) {
        y = pad.surfaceY - 100;
        velocityY = 0;
    } else {
        standingOnLilyPad = null;
    }
}
if (pad.ripple > 0) {
    ctx.save();

    ctx.globalAlpha = pad.ripple * 0.6;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;

    const radius = 65 + (1 - pad.ripple) * 45;

    ctx.beginPath();
    ctx.ellipse(
        pad.x + pad.width / 2,
        pad.surfaceY + 5,
        radius,
        radius * 0.18,
        0, 0, Math.PI * 2
    );
    ctx.stroke();

    ctx.restore();

    pad.ripple = Math.max(0, pad.ripple - 0.025);
}
        ctx.drawImage(
            lilyPad,
            pad.x - 15,
            pad.surfaceY - 50,
            155,
            70
        );
    }
}
if (currentLevel === 2 &&
    blueberryCollectible.complete &&
    blueberryCollectible.naturalWidth > 0) {

    for (const berry of blueberries) {
        if (!berry.collected) {
            const floatY = Math.sin(
                performance.now() / 500 + berry.x
            ) * 5;

            ctx.imageSmoothingEnabled = false;

            ctx.drawImage(
                blueberryCollectible,
                berry.x,
                berry.y + floatY,
                40, 40
            );

            ctx.imageSmoothingEnabled = true;
        }
    }
}
if (!berry.collected && berryImage.complete && berryImage.naturalWidth > 0) {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(berryImage, berry.x, berry.y, 40, 40);
    ctx.imageSmoothingEnabled = true;
}
if (!berry2.collected && berryImage.complete && berryImage.naturalWidth > 0) {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(berryImage, berry2.x, berry2.y, 40, 40);
    ctx.imageSmoothingEnabled = true;
}
if (!berry3.collected && berryImage.complete && berryImage.naturalWidth > 0) {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(berryImage, berry3.x, berry3.y, 40, 40);
    ctx.imageSmoothingEnabled = true;
}
if (!berry4.collected) {
    ctx.drawImage(berryImage, berry4.x, berry4.y, 40, 40);
}

if (!berry5.collected) {
    ctx.drawImage(berryImage, berry5.x, berry5.y, 40, 40);
}

if (!berry6.collected) {
    ctx.drawImage(berryImage, berry6.x, berry6.y, 40, 40);
}
if (currentLevel !== 3) {
ctx.save();
const activePortal = currentLevel === 1
    ? portal : blueberryPortal;
const glow = 15 + Math.sin(performance.now() / 400) * 8;

ctx.shadowColor = currentLevel === 1
    ? "#c084fc" : "#8494D9";
ctx.shadowBlur = glow;

const portalColor = ctx.createRadialGradient(
    activePortal.x+ 50,activePortal.y + 80, 5,
    activePortal.x + 50, activePortal.y + 80, 80
);

if (currentLevel === 1) {
    portalColor.addColorStop(0, "#fff5ff");
    portalColor.addColorStop(0.5, "#d6b4fa");
    portalColor.addColorStop(1, "#b26be2");
} else {
    portalColor.addColorStop(0, "#ffffff");
    portalColor.addColorStop(0.5, "#b6c5f5");
    portalColor.addColorStop(1, "#6276BD");
}

ctx.fillStyle = portalColor;

ctx.beginPath();
ctx.ellipse(
    activePortal.x + 50,
    activePortal.y + 80,
    50, 80, 0, 0, Math.PI * 2
);

ctx.fill();

ctx.strokeStyle = "#e9c9ff";
ctx.lineWidth = 5;
ctx.stroke();
for (let i = 0; i < 12; i++) {
    const angle = performance.now() / 1000 + i * Math.PI / 6;
const sparkleX = activePortal.x + 50 + Math.cos(angle) * 65;
const sparkleY = activePortal.y + 80 + Math.sin(angle) * 90;

    const size = 3 + Math.sin(angle * 3) * 2;

    ctx.fillStyle = score === 6 ? "#ffffff" : "#d6b4fa";

    ctx.beginPath();
    ctx.arc(sparkleX, sparkleY, size, 0, Math.PI * 2);
    ctx.fill();
}
ctx.restore();
}
if (wasInAir && velocityY === 0) {
    landingTimer = 8;
}

wasInAir = velocityY !== 0;
if (velocityY < 0) {
    stretchX = 0.9;
    stretchY = 1.1;
} else if (velocityY > 0) {
    stretchX = 1.05;
    stretchY = 0.95;
} else {
    idleTime += 0.05;
    stretchX = 1;
    stretchY = 1;

    if (!moveRight && !moveLeft) {
        stretchY = 1 + Math.sin(idleTime) * 0.025;
    }
}
if (landingTimer > 0 && velocityY === 0) {
    stretchX = 1 + landingTimer * 0.015;
    stretchY = 1 - landingTimer * 0.015;
    landingTimer--;
}
ctx.save();

ctx.translate(x + (facingRight ? 0 : 80), y - bounce);
if (
    score === 6 &&
    y >= 300 &&
    (
        (currentLevel === 1 && x >= portal.x + 10) ||
        (currentLevel === 2 && x >= blueberryPortal.x + 10)
    )
) {
   if (!enteringPortal) {
    portalSound.currentTime = 0;
    portalSound.play().catch(() => {});
}

enteringPortal = true;
}

if (enteringPortal) {
    portalScale = Math.max(0, portalScale - 0.015);
    portalOpacity = Math.max(0, portalOpacity - 0.015);

    ctx.globalAlpha = portalOpacity;

    ctx.translate(40, 50);
    ctx.scale(portalScale, portalScale);
    ctx.translate(-40, -50);
}

if (!facingRight) {
    ctx.scale(-1, 1);
}

const activeWalk = currentLevel === 1
    ? walkImage
    : blueberryWalk;

if (currentLevel !== 3 &&
    (moveRight || moveLeft) &&
    velocityY === 0 &&
    activeWalk.complete &&
    activeWalk.naturalWidth > 0) {
const activeWalk = currentLevel === 1
    ? walkImage
    : blueberryWalk;
    const frameWidth = activeWalk.width / 4;
const frameHeight = activeWalk.height;

    ctx.drawImage(
        activeWalk,
        walkFrame * frameWidth, 0,
        frameWidth, frameHeight,
        0, 0, 80, 100
    );

} else {

if (currentLevel === 1) {
    ctx.drawImage(strawberry, -10, 0, 100, 100);
} else if (currentLevel === 3 && reunionAnimating) {

    const elapsed =
        performance.now() - reunionAnimationStart;

    // Play the separation frames backwards
    const frame = 7 - Math.min(
    7,
    Math.floor(elapsed / 150)
);

    if (twinsSplit.complete &&
        twinsSplit.naturalWidth > 0) {

        const fw = twinsSplit.naturalWidth / 4;
        const fh = twinsSplit.naturalHeight / 2;

        const column = frame % 4;
        const row = Math.floor(frame / 4);

        const height = 180;
        const width = height * fw / fh;

        ctx.drawImage(
            twinsSplit,
            column * fw,
            row * fh,
            fw,
            fh,
            40 - width / 2,
            100 - height,
            width,
            height
        );
    }

} else if (currentLevel === 2) {
    ctx.drawImage(blueberry, 5, -10, 70, 110);
} else if (currentLevel === 3 && bossBattleActive) {
// Cherry Girl damage flash
ctx.save();

const girlHitElapsed =
    performance.now() - girlLastHit;

if (girlHitElapsed < hitInvincibility) {
    ctx.globalAlpha =
        Math.floor(girlHitElapsed / 100) % 2 === 0
            ? 0.35
            : 1;
}
    const girlElapsed = performance.now() - girlCombatStart;

// Finish the throwing animation
if (
    (girlCombatState === "knife" ||
     girlCombatState === "bomb") &&
    girlElapsed >= 560
) {
    girlCombatState = "idle";
}

// Choose the correct animation
const girlState =
    girlCombatState === "knife" ||
    girlCombatState === "bomb"
        ? girlCombatState
        : (moveRight || moveLeft) ? "walk" : "idle";

const frames = girlCombatFrames[girlState];

const frameIndex =
    girlState === "knife" || girlState === "bomb"
        ? Math.min(frames.length - 1,
            Math.floor(girlElapsed / 70))
        : Math.floor(performance.now() / 120) %
            frames.length;

const [sx, sy, sw, sh] = frames[frameIndex];

const scaleX = cherryGirlCombat.naturalWidth / 1536;
const scaleY = cherryGirlCombat.naturalHeight / 1024;

const drawH = 140;
const drawW = drawH * (sw / sh);

if (cherryGirlCombat.complete &&
    cherryGirlCombat.naturalWidth > 0) {

    ctx.imageSmoothingEnabled = false;

    ctx.drawImage(
        cherryGirlCombat,
        sx * scaleX,
        sy * scaleY,
        sw * scaleX,
        sh * scaleY,
        40 - drawW / 2,
        100 - drawH,
        drawW,
        drawH
    );

} else {
    ctx.drawImage(girlBattle, -20, -40, 120, 140);
}
ctx.restore();
    const boyFrames = boyCombatFrames[boyCombatState];

const boyFrameIndex = boyCombatState === "attack"
    ? Math.min(
        boyFrames.length - 1,
        Math.floor(
            (performance.now() - boyCombatStart) / 85
        )
    )
    : Math.floor(
        performance.now() /
        (boyCombatState === "run" ? 65 : 180)
    ) % boyFrames.length;

const [bx, by, bw, bh] = boyFrames[boyFrameIndex];

const boyScaleX = cherryBoyCombat.naturalWidth / 1448;
const boyScaleY = cherryBoyCombat.naturalHeight / 1086;

const boyH = 140;
const boyW = boyH * (bw / bh);

ctx.save();

// Give Cherry Boy independent movement and direction
// Cherry Boy damage flash
const boyHitElapsed =
    performance.now() - boyLastHit;

if (boyHitElapsed < hitInvincibility) {
    ctx.globalAlpha =
        Math.floor(boyHitElapsed / 100) % 2 === 0
            ? 0.35
            : 1;
}
if (!facingRight) {
    ctx.scale(-1, 1);
}

ctx.translate(
    cherryBoy.x - x + (facingRight ? 40 : -40),
    cherryBoy.y - y + bounce + 100
);

if (!cherryBoy.facingRight) {
    ctx.scale(-1, 1);
}
// Cherry Boy knocked-out pose
if (boyKnockedOut) {

    ctx.globalAlpha = 0.8;

    ctx.translate(-45, -30);
    ctx.rotate(-Math.PI / 2);
}
if (cherryBoyCombat.complete &&
    cherryBoyCombat.naturalWidth > 0) {

    ctx.imageSmoothingEnabled = false;

    ctx.drawImage(
        cherryBoyCombat,
        bx * boyScaleX,
        by * boyScaleY,
        bw * boyScaleX,
        bh * boyScaleY,
        -boyW / 2,
        -boyH,
        boyW,
        boyH
    );

} else {
    ctx.drawImage(boyBattle, -60, -140, 120, 140);
}

ctx.restore();


} else if (
    currentLevel === 3 &&
    (moveRight || moveLeft) &&
    velocityY === 0 &&
    cherryTwinsWalk.complete &&
    cherryTwinsWalk.naturalWidth > 0
) {
    const frame = Math.floor(performance.now() / 120) % 6;
    const fw = cherryTwinsWalk.naturalWidth / 6;
    const fh = cherryTwinsWalk.naturalHeight;

    ctx.drawImage(
        cherryTwinsWalk,
        frame * fw, 0, fw, fh,
        -15, -50, 110, 190
    );

} else if (
    !bossBattleActive &&
(twinsSplitting || twinsSplitDone) &&
    twinsSplit.complete &&
    twinsSplit.naturalWidth > 0
) {
    const elapsed = performance.now() - twinsSplitStart;

   const frame = Math.min(7, Math.floor(elapsed / 150));

    const fw = twinsSplit.naturalWidth / 4;
    const fh = twinsSplit.naturalHeight / 2;

    const column = frame % 4;
    const row = Math.floor(frame / 4);

    const height = 180;
    const width = height * (fw / fh);

    ctx.imageSmoothingEnabled = false;

    ctx.drawImage(
        twinsSplit,
        column * fw,
        row * fh,
        fw,
        fh,
        40 - width / 2,
        100 - height,
        width,
        height
    );

   if (elapsed >= twinsSplitDuration) {
    twinsSplitting = false;
    twinsSplitDone = true;

    if (!battleDialogueStarted) {
        battleDialogueStarted = true;
        battleDialogueActive = true;
        bossDialogueActive = false;

        dialogueActive = true;
        dialogueIndex = 0;
        dialogueStart = performance.now();
        dialogueFading = false;

        moveLeft = false;
        moveRight = false;
    }
}

} else if (
    bossCutsceneActive &&
    bossCutsceneStage >= 3 &&
    cherryTwinsSurprised.complete &&
    cherryTwinsSurprised.naturalWidth > 0
) {
    const height = 110;
    const width = height * (
        cherryTwinsSurprised.naturalWidth /
        cherryTwinsSurprised.naturalHeight
    );

    ctx.drawImage(
        cherryTwinsSurprised,
        40 - width / 2,
        -10,
        width,
        height
    );

} else if (cherryTwins.complete && cherryTwins.naturalWidth > 0) {

        const height = 110;
        const width = height *
            (cherryTwins.naturalWidth / cherryTwins.naturalHeight);

        ctx.drawImage(
            cherryTwins,
            40 - width / 2,
            -10,
            width,
            height
        );
    }
}

ctx.restore();
ctx.restore();
if (((enteringPortal && portalOpacity <= 0) || transforming) && !cherryTransforming) {
    ctx.save();

if (transforming) {
    ctx.globalAlpha = fadeOpacity;
}
   if (!transforming) {
    const nextButton = document.getElementById("nextLevelBtn");

nextButton.style.display = "block";

nextButton.textContent = currentLevel === 1
    ? "Level 2 →"
    : "Level 3 →";

nextButton.style.background = currentLevel === 1
    ? "#f4b4d0"
    : "#b6c5f5";

nextButton.style.color = currentLevel === 1
    ? "#a64d79"
    : "#485A9E";

nextButton.style.borderColor = currentLevel === 1
    ? "#df8eaf"
    : "#8494D9";
}
    const time = performance.now();

    if (transforming) {
    const progress = Math.min(
        (performance.now() - transformationStart) / 1200, 1
    );

    const r = Math.round(255 - 35 * progress);
    const g = Math.round(230 + 4 * progress);
    const b = Math.round(240 + 15 * progress);

    ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
} else {
    ctx.fillStyle = currentLevel === 1
    ? "rgba(255,230,240,0.95)"
    : "rgba(220,225,255,0.95)";
}
    ctx.fillRect(0, 0, 800, 450);

    ctx.textAlign = "center";
   ctx.fillStyle = (transforming || currentLevel === 2)
    ? "#6276BD"
    : "#d94f70";
    ctx.font = "bold 42px Arial";
   ctx.fillText(
    transforming
    ? "Heading to Level Blueberry..."
    : "Level " + currentLevel + " Complete!",
    400, 75
);

    ctx.font = "22px Arial";
  if (!transforming) {
    ctx.fillText(
    currentLevel === 1
        ? "You collected all the strawberries!"
        : "You collected all the blueberries!",
    400, 115
);
}
    ctx.imageSmoothingEnabled = true;
ctx.imageSmoothingQuality = "high";
if (transforming) {
    const elapsed = performance.now() - transformationStart;

    function drawSpin(image, frame, edges, top, bottom) {
        if (!image.complete || !image.naturalWidth) return;

        const scaleX = image.width / 2048;
        const scaleY = image.height / 682;

        const sx = edges[frame] * scaleX;
        const sw = (edges[frame + 1] - edges[frame]) * scaleX;
        const sy = top * scaleY;
        const sh = (bottom - top) * scaleY;

        const height = 220;
        const width = sw / sh * height;

        ctx.drawImage(
            image,
            sx, sy, sw, sh,
            400 - width / 2, 135,
            width, height
        );
    }

    if (elapsed < 600) {
        const frame = Math.min(3, Math.floor(elapsed / 150));

        drawSpin(
            strawberrySpin,
            frame,
            [30, 298, 558, 798, 1038, 1280, 1525, 1770, 2048],
            110, 525
        );

    } else if (elapsed < 1200) {
        const frame = Math.min(
            7, 4 + Math.floor((elapsed - 600) / 150)
        );

        drawSpin(
            blueberrySpin,
            frame,
            [0, 276, 528, 762, 1018, 1275, 1530, 1775, 2048],
            120, 585
        );

    } else {
        const frame = Math.min(
            9, Math.floor((elapsed - 1200) / 180)
        );

        const centers = [
            124, 327, 528, 730, 932,
            1132, 1330, 1530, 1732, 1934
        ];

        const scaleX = blueberryEmote.width / 2048;
        const scaleY = blueberryEmote.height / 682;

        ctx.drawImage(
            blueberryEmote,
            (centers[frame] - 98) * scaleX,
            145 * scaleY,
            196 * scaleX,
            410 * scaleY,
            345, 135, 110, 230
        );
    
    }

    // Magical transformation glow
    const flash = Math.max(
        0, 1 - Math.abs(elapsed - 600) / 250
    );

    if (flash > 0) {
        const glow = ctx.createRadialGradient(
            400, 250, 10,
            400, 250, 160
        );

        glow.addColorStop(0, `rgba(255,255,255,${flash})`);
        glow.addColorStop(1, "rgba(255,255,255,0)");

        ctx.fillStyle = glow;
        ctx.fillRect(240, 90, 320, 320);
    }
}
    if (currentLevel === 1 && !transforming && danceImage.complete && danceImage.naturalWidth > 0) {
        const frame = Math.floor(time / 130) % 8;

const edges = [
    15, 240, 463, 681, 896,
    1118, 1339, 1558, 1774
];

const sx = edges[frame];
const sw = edges[frame + 1] - sx;
const sy = 230;
const sh = 390;

const height = 220;
const width = sw / sh * height;

const danceX = 400 + Math.sin(time / 600) * 85;

ctx.drawImage(
    danceImage,
    sx, sy, sw, sh,
    danceX - width / 2, 155,
    width, height
);
    }
if (
    currentLevel === 2 &&
    !transforming &&
    score === 6 &&
    enteringPortal &&
    portalOpacity <= 0 &&
    blueberryVictory.complete &&
    blueberryVictory.naturalWidth > 0
) {
    if (blueberryVictoryStart === null) {
        blueberryVictoryStart = performance.now();
    }

    const elapsed = performance.now() - blueberryVictoryStart;

    const frame = Math.min(5, Math.floor(elapsed / 120));

const centers = [197, 554, 908, 1264, 1617, 1974];

const scaleX = blueberryVictory.width / 2172;
const scaleY = blueberryVictory.height / 724;

const height = 245;
const width = (230 / 440) * height;

ctx.drawImage(
    blueberryVictory,
    (centers[frame] - 115) * scaleX,
    150 * scaleY,
    230 * scaleX,
    440 * scaleY,
    400 - width / 2, 126,
    width, height
);

if (elapsed >= 600) {

        ctx.save();

        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#6276BD";
        ctx.lineWidth = 3;

        ctx.beginPath();
        ctx.roundRect(465, 175, 100, 50, 20);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(468, 205);
        ctx.lineTo(450, 220);
        ctx.lineTo(480, 215);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#6276BD";
        ctx.font = "bold 24px Arial";
        ctx.textAlign = "center";
        ctx.fillText("Nice!", 515, 208);

        ctx.restore();
    }
}
    if (!transforming) {
    ctx.fillText("You made the garden bloom!", 400, 410);
}

    ctx.textAlign = "left";
    ctx.restore();
}
if (blueberryEntranceDone && !level2IntroShown) {
    level2IntroStart = performance.now();
    level2IntroShown = true;
}
if (level2IntroShown) {
    const introElapsed = performance.now() - level2IntroStart;

    if (introElapsed < 4000) {
        const opacity = Math.min(
            1,
            introElapsed / 1000,
            (4000 - introElapsed) / 1000
        );

        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.textAlign = "center";
        ctx.fillStyle = "#6276BD";

        ctx.font = "bold 48px Arial";
        ctx.fillText("Level 2", 400, 210);

        ctx.font = "24px Arial";
        ctx.fillText("Collect all the blueberries!", 400, 250);

        ctx.restore();
    }
}
// Level 3 title during gameplay
if (currentLevel === 3 && level3IntroShown) {
    const introElapsed =
        performance.now() - level3IntroStart;

    if (introElapsed < 1500) {
        ctx.save();

        ctx.globalAlpha =
            Math.min(1, (1500 - introElapsed) / 600);

        ctx.textAlign = "center";
        ctx.fillStyle = "#ffd1dc";

        ctx.font = "bold 42px Arial";
        ctx.fillText("Level 3", 400, 65);

        ctx.font = "24px Arial";
        ctx.fillText("Cherry Garden", 400, 100);

        ctx.restore();

    } else {
        level3IntroShown = false;
    }
}
if (cherryTransforming) {
    const elapsed = (performance.now() - cherryTransformationStart) * 0.6;

   const progress = Math.min(1, elapsed / 650);
nightOpacity = progress * progress * (3 - 2 * progress);

    ctx.save();

    ctx.fillStyle = "#e5ddfa";
    ctx.fillRect(0, 0, 800, 450);

    ctx.globalAlpha = nightOpacity;

    const nightSky = ctx.createLinearGradient(0, 0, 0, 450);

    nightSky.addColorStop(0, "#15152f");
    nightSky.addColorStop(0.5, "#303052");
    nightSky.addColorStop(1, "#655078");

    ctx.fillStyle = nightSky;
    ctx.fillRect(0, 0, 800, 450);
// Twinkling stars
for (let i = 0; i < 65; i++) {
    const starX = (i * 137 + 23) % 800;
    const starY = (i * 79 + 15) % 350;

    const twinkle = 0.5 + Math.sin(elapsed / 400 + i) * 0.4;

    ctx.globalAlpha = nightOpacity * twinkle;
    ctx.fillStyle = "#fff5d6";

    ctx.beginPath();
    ctx.arc(starX, starY, 1 + i % 2, 0, Math.PI * 2);
    ctx.fill();
}

// Glowing moon
ctx.globalAlpha = nightOpacity;
ctx.shadowColor = "#fff5d6";
ctx.shadowBlur = 25;
ctx.fillStyle = "#fff5d6";

ctx.beginPath();
ctx.arc(680, 85, 38, 0, Math.PI * 2);
ctx.fill();

ctx.shadowBlur = 0;
// Cherry transformation animation
ctx.globalAlpha = 1;

if (
    cherryTransformation.complete &&
    cherryTransformation.naturalWidth > 0
) {
    const frames = [
        [10, 170, 245, 400],
        [265, 155, 340, 425],
        [610, 155, 335, 425],
        [950, 135, 340, 445],
        [1295, 135, 370, 445],
        [1670, 135, 378, 445]
    ];

    const frame = Math.min(
        5,
        Math.floor(elapsed / 110)
    );

    const [sx, sy, sw, sh] = frames[frame];

    const scaleX = cherryTransformation.naturalWidth / 2048;
    const scaleY = cherryTransformation.naturalHeight / 682;

    const scale = 0.55;
    const drawWidth = sw * scale;
    const drawHeight = sh * scale;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    if (frame === 5 &&
    cherryTransformFinal.complete &&
    cherryTransformFinal.naturalWidth > 0) {

    const finalHeight = 220;
    const finalWidth = finalHeight *
        cherryTransformFinal.naturalWidth /
        cherryTransformFinal.naturalHeight;

    ctx.drawImage(
        cherryTransformFinal,
        400 - finalWidth / 2,
        355 - finalHeight,
        finalWidth,
        finalHeight
    );

} else {
    ctx.drawImage(
        cherryTransformation,
        sx * scaleX,
        sy * scaleY,
        sw * scaleX,
        sh * scaleY,
        400 - drawWidth / 2,
        355 - (550 - sy) * scale,
        drawWidth,
        drawHeight
    );
}
}
ctx.globalAlpha = 1;


// Magical transformation glow
const flash = Math.max(
    0, 1 - Math.abs(elapsed - 330) / 200
);

const magicGlow = ctx.createRadialGradient(
    400, 230, 10,
    400, 230, 190
);

magicGlow.addColorStop(0, `rgba(255,190,220,${flash})`);
magicGlow.addColorStop(1, "rgba(255,190,220,0)");

ctx.fillStyle = magicGlow;
ctx.fillRect(200, 30, 400, 400);

// Level 3 title
if (elapsed >= 650) {
    ctx.globalAlpha = Math.min(
        1, (elapsed - 650) / 250
    );

    ctx.textAlign = "center";
    ctx.fillStyle = "#ffd1dc";
    ctx.font = "bold 42px Arial";
    ctx.fillText("Level 3", 400, 65);

    ctx.font = "24px Arial";
    ctx.fillText("Cherry Garden", 400, 100);

    ctx.globalAlpha = 1;
}// Cherry transformation animation
    ctx.restore();
    if (elapsed >= cherryTransformationDuration) {
    currentLevel = 3;

    cherryTransforming = false;

    score = 0;
    x = 50;
    y = 300;
    cameraX = 0;

    velocityY = 0;
    moveLeft = false;
    moveRight = false;
    facingRight = true;

    enteringPortal = false;
    portalScale = 1;
    portalOpacity = 1;

    standingOnLilyPad = null;

    level3IntroStart = performance.now();
    level3IntroShown = true;
    cherryEntering = true;
    portalSound.currentTime = 0;
portalSound.play().catch(() => {});
cherryEntranceDone = false;
cherryEntranceOpacity = 1;
}
}
if (
    bossCutsceneActive &&
  (
    bossCutsceneStage === 0 ||
    (
        bossCutsceneStage === 3 &&
        performance.now() - cherryStolenTime >= 1000 &&
!groundShaking
    )
)
) {
    ctx.save();

    const bubbleX = Math.max(10, Math.min(610, x - cameraX - 30));
    const bubbleY = y - 85;

    ctx.fillStyle = "#ffe1eb";
    ctx.strokeStyle = "#d95b79";
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.roundRect(bubbleX, bubbleY, 180, 45, 15);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#a83255";
    ctx.font = bossCutsceneStage === 0
    ? "bold 20px Arial"
    : "bold 12px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        bossCutsceneStage === 0
    ? "There it is!"
    : "HEY! THAT'S OUR CHERRY!",
        bubbleX + 90,
        bubbleY + 29
    );

    ctx.restore();
}
if (dialogueActive) {
    ctx.save();
if (dialogueFading) {
    const fadeElapsed = performance.now() - dialogueFadeStart;

    ctx.globalAlpha = Math.max(0, 1 - fadeElapsed / 500);

    if (fadeElapsed >= 500) {
        dialogueActive = false;
        dialogueFinished = true;
        dialogueFading = false;
        // Complete the game after the final dialogue
 if (finalDialogueActive) {

    finalDialogueActive = false;
    dialogueActive = false;

    gameCompleted = true;
    gameCompletionStart = performance.now();
    endingSound.currentTime = 0;
endingSound.play().catch(() => {});
    finalCelebrationStart = null;

    moveLeft = false;
    moveRight = false;
    velocityY = 0;

    ctx.restore();
    requestAnimationFrame(update);
    return;
}
      if (battleDialogueActive) {
    battleDialogueActive = false;
    bossCutsceneActive = true;
    bossBattleActive = false;

    document.getElementById("bossInstructions").style.display = "flex";
    y = 300;
    velocityY = 0;

    cherryGirl.x = x;
    cherryGirl.y = 300;

    cherryBoy.x = x + 100;
    // Save starting positions for retry
battleStartX = x;
battleStartBoyX = cherryBoy.x;

// Reset boss attack timer
bossLastAttack = performance.now();
    cherryBoy.y = 300;

    moveLeft = false;
    moveRight = false;
}
        if (bossDialogueActive && !bossCutsceneStarted) {
    bossDialogueActive = false;
    bossCutsceneActive = true;
    bossCutsceneStarted = true;
    bossCutsceneStart = performance.now();
    bossCutsceneStage = 0;

    finalCherry.x = 1480;
    finalCherry.y = 260;
    finalCherry.visible = true;
}
        moveLeft = false;
        moveRight = false;
    }
}
if (!dialogueActive) {
    ctx.restore();
    requestAnimationFrame(update);
    return;
}
    // Blur the game background
    ctx.filter = "blur(6px)";
    ctx.drawImage(canvas, 0, 0);
    ctx.filter = "none";

    // Darken the background slightly
    ctx.fillStyle = "rgba(21, 21, 47, 0.45)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
const dialogue = finalDialogueActive
    ? finalDialogue[dialogueIndex]
    : battleDialogueActive
        ? battleDialogue[dialogueIndex]
        : bossDialogueActive
            ? bossDialogue[dialogueIndex]
            : cherryDialogue[dialogueIndex];
const elapsed = performance.now() - dialogueStart;

const talking = elapsed < dialogue.text.length * 35;
const annoyed = dialogue.girl && (
    dialogue.text.includes("walking in your sleep") ||
    dialogue.text.includes("Cherries don't sleep") ||
    dialogue.text.includes("Seriously?!")
);

playDialogueSound(talking && !dialogueFading, annoyed);
const mouthOpen = talking && Math.floor(elapsed / 150) % 2 === 0;

const portrait = battleDialogueActive
    ? (dialogue.girl ? girlBattle : boyBattle)
    : dialogue.girl
        ? (["You're literally walking in your sleep.",
            "Cherries don't sleep!"].includes(dialogue.text)
            ? (mouthOpen ? cherryGirlMadOpen : cherryGirlMadClosed)
            : (mouthOpen ? cherryGirlOpen : cherryGirlClosed))
        : (mouthOpen ? cherryBoyOpen : cherryBoyClosed);
if (finalDialogueActive) {

    drawFinalDialoguePortrait();

} else if (
    bossDialogueActive &&
dialogue.girl &&
dialogue.text !== "Cherries don't sleep!" &&
cherryGirlConfused.complete &&
    cherryGirlConfused.naturalWidth > 0
) {
    const fw = cherryGirlConfused.naturalWidth / 2;
    const fh = cherryGirlConfused.naturalHeight;

    const frame = mouthOpen ? 1 : 0;
    const height = 280;
    const width = height * (fw / fh);

    ctx.drawImage(
        cherryGirlConfused,
        frame * fw, 0, fw, fh,
        220 - width / 2,
        310 - height,
        width, height
    );

} else if (portrait.complete && portrait.naturalWidth > 0) {
    const height = 280;
    const width = height *
        (portrait.naturalWidth / portrait.naturalHeight);

    ctx.drawImage(
        portrait,
       (dialogue.girl ? 220 : 580) - width / 2,
        310 - height,
        width,
        height
    );
}
    // Dialogue box
    ctx.fillStyle = dialogue.girl
    ? "#ffe1eb"
    : "#e5ddfa";
ctx.strokeStyle = dialogue.girl
    ? "#d95b79"
    : "#8494d9";
    ctx.lineWidth = 4;

    ctx.beginPath();
    ctx.roundRect(40, 310, 720, 115, 20);
    ctx.fill();
    ctx.stroke();
// Character name
ctx.textAlign = "left";
ctx.fillStyle = dialogue.girl
    ? "#a83255"
   : "#6276BD";
ctx.font = "bold 22px Arial";
ctx.fillText(dialogue.speaker, 65, 340);

// Typewriter dialogue
const visibleText = dialogue.text.substring(
    0, Math.floor(elapsed / 35)
);

ctx.fillStyle = "#493547";
ctx.font = "20px Arial";
ctx.fillText(visibleText, 65, 375);

// Continue instruction
if (!talking) {
    ctx.textAlign = "right";
    ctx.fillStyle = dialogue.girl ? "#a83255" : "#6276BD";
    ctx.font = "15px Arial";
    ctx.fillText("Continue ▶", 735, 408);
}
    ctx.restore();
}
if (currentLevel === 3 && boss.visible && !bossAppearing) {
    ctx.save();

    const barWidth = 340;
    const barHeight = 22;
    const barX = (canvas.width - barWidth) / 2;
    const barY = 45;

    // Boss name
    ctx.textAlign = "center";
    ctx.font = "bold 24px Arial";
    ctx.fillStyle = "#ffd1dc";
    ctx.fillText("VENUS BOSS", canvas.width / 2, 32);

    // Health bar background
    ctx.fillStyle = "#382438";
    ctx.beginPath();
    ctx.roundRect(barX, barY, barWidth, barHeight, 10);
    ctx.fill();

    // Remaining health
    const healthWidth = barWidth *
        Math.max(0, boss.health / boss.maxHealth);

    if (healthWidth > 0) {
        ctx.fillStyle = "#d94f70";
        ctx.beginPath();
        ctx.roundRect(barX, barY, healthWidth, barHeight, 10);
        ctx.fill();
    }

    // Border
    ctx.strokeStyle = "#ffb3c6";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(barX, barY, barWidth, barHeight, 10);
    ctx.stroke();

    // HP text
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 14px Arial";
    ctx.fillText(
        boss.health + " / " + boss.maxHealth + " HP",
        canvas.width / 2,
        barY + 16
    );

    ctx.restore();
}
// Display both twins' health bars
drawTwinHealthBars();
// Display boss battle defeat screen
if (bossBattleLost) {

    ctx.save();

    // Dark transparent background
    ctx.fillStyle = "rgba(37, 36, 66, 0.88)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.textAlign = "center";

    // Defeat title
    ctx.fillStyle = "#ffc1d8";
    ctx.font = "bold 48px Arial";

    ctx.fillText(
        "Oh, cherries!",
        canvas.width / 2,
        175
    );

    // Encouraging message
    ctx.fillStyle = "#e2d7ed";
    ctx.font = "22px Arial";

    ctx.fillText(
        "We're not giving up that easily!",
        canvas.width / 2,
        225
    );

    // Cherry decoration
    ctx.font = "55px Arial";

    ctx.fillText(
        "🍒",
        canvas.width / 2,
        310
    );

    ctx.restore();
}
if (currentLevel === 3 &&
    finalCherryReleased &&
    !finalCherryCollected) {

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    ctx.globalAlpha = Math.min(
        1,
        (performance.now() - lastCherryPromptStart) / 1000
    );

    ctx.textAlign = "center";
    ctx.font = "bold 30px Arial";
    ctx.fillStyle = "#ff4d6d";

    ctx.fillText("Collect the last cherry!", canvas.width / 2, 95);

    ctx.restore();
}
// Show retry button only after defeat
document.getElementById("retryBossBtn").style.display =
    bossBattleLost ? "block" : "none";
    requestAnimationFrame(update);
   ctx.fillStyle =
    currentLevel === 3 ? "#f8d4df" :
    currentLevel === 2 ? "#e5ddfa" :
    "#fff0f5";
if (!enteringPortal && !dialogueActive) {
    ctx.fillStyle = currentLevel === 1
        ? "#fff0f5" : "#e5ddfa";

    ctx.fillRect(15, 15, 190, 45);

    if (currentLevel === 3) {
    ctx.font = "28px Arial";
    ctx.fillText("🍒", 20, 47);
} else {
    const scoreIcon = currentLevel === 1
        ? berryImage : blueberryCollectible;

    ctx.drawImage(scoreIcon, 20, 20, 35, 35);
}

    ctx.font = "bold 22px Arial";

    ctx.fillStyle =
    currentLevel === 3 ? "#a83255" :
    currentLevel === 2 ? "#6276BD" :
    "#d94f70";

    ctx.fillText("Score: " + score + "/6", 60, 45);
}
update();
document.getElementById("playBtn").addEventListener("click", () => {
    document.getElementById("welcomeScreen").style.display = "none";

    const intro = document.getElementById("levelIntro");

    intro.classList.add("show");

    setTimeout(() => {
        intro.classList.remove("show");
    }, 3000);
});

document.getElementById("howToPlayBtn").addEventListener("click", () => {
    document.getElementById("howToPlayPopup").style.display = "flex";
});

document.getElementById("closeInstructions").addEventListener("click", () => {
    document.getElementById("howToPlayPopup").style.display = "none";
});
document.getElementById("nextLevelBtn").addEventListener("click", () => {
    if (currentLevel === 1) {
        transforming = true;
        transformationStart = performance.now();
        strawberryTransformSound.currentTime = 0;
strawberryTransformSound.play().catch(() => {});

        document.getElementById("nextLevelBtn").style.display = "none";
    } else if (currentLevel === 2) {
    cherryTransforming = true;
    cherryTransformationStart = performance.now();
    blueberryTransformSound.currentTime = 0;
blueberryTransformSound.play().catch(() => {});
    nightOpacity = 0;

    document.getElementById("nextLevelBtn").style.display = "none";
}
});
// Automatically restart Level 1
if (sessionStorage.getItem("playAgain") === "true") {

    sessionStorage.removeItem("playAgain");

    document.getElementById("playBtn").click();
}
// TEMPORARY ENDING TEST
document.addEventListener("keydown", function(event) {
    if (event.code === "KeyT") {

        currentLevel = 3;
        gameCompleted = true;
        gameCompletionStart = performance.now();
        finalCelebrationStart = null;

        dialogueActive = false;
        moveLeft = false;
        moveRight = false;
    }
});