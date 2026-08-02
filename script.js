// ============================================
// SELECT PAGES
// ============================================

const signInPage = document.getElementById("signInPage");
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");
const page4 = document.getElementById("page4");
const page5 = document.getElementById("page5");

const nameInput = document.getElementById("nameInput");
const signInBtn = document.getElementById("signInBtn");
const guestBtn = document.getElementById("guestBtn");
const welcomeMessage = document.getElementById("welcomeMessage");
const friendNameEl = document.getElementById("friendName");

const gift = document.getElementById("gift");
const envelope = document.getElementById("envelope");

const typing = document.getElementById("typing");

const certificateBtn = document.getElementById("certificateBtn");
const restart = document.getElementById("restart");

// ============================================
// MESSAGE
// ============================================

const message = `Hi 😊

Happy Friendship Day!

Out of billions of people on the internet...

I'm really glad our paths crossed.

Thank you for every random conversation,
every laugh,
and every little moment.

Stay exactly the way you are.

You're genuinely an amazing friend.

I hope we continue making lots of memories together.

Have an awesome Friendship Day! 🌸✨`;

// ============================================
// PAGE FUNCTION
// ============================================

function showPage(page){

document.querySelectorAll(".page").forEach(p=>{

p.classList.remove("active");

});

page.classList.add("active");

window.scrollTo({

top:0,

behavior:"smooth"

});

}

function applyName(name){

const displayName = name ? name : "Amazing Friend 🌸";

friendNameEl.textContent = displayName;

welcomeMessage.textContent = name ? `Welcome, ${displayName}!` : "Someone made something just for you 😊";

}

function signIn(){

const name = nameInput.value.trim();

if(!name){

nameInput.focus();

return;

}

applyName(name);

localStorage.setItem("friendName", name);

showPage(page1);

}

signInBtn.onclick = signIn;

guestBtn.onclick = ()=>{

applyName("");

localStorage.removeItem("friendName");

showPage(page1);

};

nameInput.addEventListener("keyup", e=>{

if(e.key === "Enter"){

signIn();

}

});

const storedName = localStorage.getItem("friendName");

if(storedName){

nameInput.value = storedName;

applyName(storedName);

showPage(page1);

}

// ============================================
// GIFT
// ============================================

gift.onclick=()=>{

gift.style.transform="scale(.8) rotate(15deg)";

setTimeout(()=>{

showPage(page2);

},700);

};

// ============================================
// ENVELOPE
// ============================================

envelope.onclick=()=>{

envelope.style.transform="scale(.8)";

setTimeout(()=>{

showPage(page3);

startTyping();

},600);

};

// ============================================
// TYPEWRITER
// ============================================

let index=0;

function startTyping(){

typing.innerHTML="";

index=0;

type();

}

function type(){

if(index<message.length){

typing.innerHTML+=message.charAt(index);

index++;

setTimeout(type,35);

}else{

setTimeout(()=>{

showPage(page4);

},2500);

}

}

// ============================================
// CERTIFICATE
// ============================================

certificateBtn.onclick=()=>{

showPage(page5);

};

// ============================================
// RESTART
// ============================================

restart.onclick=()=>{

location.reload();

};
// ============================================
// RANDOM STARS
// ============================================

const starsContainer = document.getElementById("stars");

for(let i=0;i<180;i++){

    const star = document.createElement("div");

    star.classList.add("star");

    const size = Math.random()*3+1;

    star.style.width = size+"px";
    star.style.height = size+"px";

    star.style.left = Math.random()*100+"vw";
    star.style.top = Math.random()*100+"vh";

    star.style.animationDuration =
    (Math.random()*3+2)+"s";

    starsContainer.appendChild(star);

}

// ============================================
// FALLING FLOWERS
// ============================================

const flowerContainer =
document.getElementById("flowers");

const flowers=["🌸","🌼","🌺","💮"];

function createFlower(){

    const flower =
    document.createElement("div");

    flower.className="flower";

    flower.innerHTML=
    flowers[Math.floor(Math.random()*flowers.length)];

    flower.style.left=
    Math.random()*100+"vw";

    flower.style.animationDuration=
    (Math.random()*6+6)+"s";

    flower.style.fontSize=
    (Math.random()*20+18)+"px";

    flowerContainer.appendChild(flower);

    setTimeout(()=>{

        flower.remove();

    },12000);

}

setInterval(createFlower,350);

// ============================================
// RAINBOW CLICK EFFECT
// ============================================

const rainbowColors=[

"#ff4d6d",
"#ff9f1c",
"#ffe66d",
"#4ecdc4",
"#5e60ce",
"#c77dff"

];

document.addEventListener("click",(e)=>{

    for(let i=0;i<8;i++){

        const dot =
        document.createElement("div");

        dot.className="rainbow";

        dot.style.background=

        rainbowColors[
        Math.floor(
        Math.random()*rainbowColors.length)];

        dot.style.left=
        e.clientX+"px";

        dot.style.top=
        e.clientY+"px";

        dot.style.animationDelay=
        (i*0.05)+"s";

        document.body.appendChild(dot);

        setTimeout(()=>{

            dot.remove();

        },900);

    }

});
// ============================================
// CONFETTI
// ============================================

const confettiContainer =
document.getElementById("confetti");

const confettiColors = [

"#FF6B6B",
"#FFD93D",
"#6BCB77",
"#4D96FF",
"#C77DFF",
"#FFFFFF"

];

function launchConfetti(){

for(let i=0;i<180;i++){

const piece =
document.createElement("div");

piece.className="confetti";

piece.style.left=
Math.random()*100+"vw";

piece.style.background=
confettiColors[
Math.floor(
Math.random()*confettiColors.length)];

piece.style.animationDuration=
(Math.random()*3+2)+"s";

piece.style.transform=
`rotate(${Math.random()*360}deg)`;

confettiContainer.appendChild(piece);

setTimeout(()=>{

piece.remove();

},5000);

}

}

// ============================================
// SHOW CERTIFICATE
// ============================================

certificateBtn.onclick=()=>{

showPage(page5);

launchConfetti();

};

// ============================================
// PENGUIN
// ============================================

const penguin =
document.querySelector(".penguin");

const penguinMessages=[

"🐧 Hi!",
"🌸 Happy Friendship Day!",
"😊 Hope you're smiling!",
"✨ Stay awesome!",
"💙 You're an amazing friend!"

];

penguin.onclick=()=>{

const bubble =
document.createElement("div");

bubble.innerHTML=

penguinMessages[
Math.floor(
Math.random()*penguinMessages.length)];

bubble.style.position="fixed";

bubble.style.bottom="110px";

bubble.style.right="40px";

bubble.style.padding="12px 20px";

bubble.style.background="white";

bubble.style.color="#333";

bubble.style.borderRadius="18px";

bubble.style.boxShadow=
"0 10px 25px rgba(0,0,0,.2)";

bubble.style.fontSize="16px";

bubble.style.zIndex="999";

bubble.style.animation=
"fadeStory .5s";

document.body.appendChild(bubble);

setTimeout(()=>{

bubble.remove();

},2500);

};

// ============================================
// SPARKLES
// ============================================

const sparkleContainer =
document.getElementById("sparkles");

function createSparkle(){

const sparkle =
document.createElement("div");

sparkle.innerHTML="✨";

sparkle.style.position="fixed";

sparkle.style.left=
Math.random()*100+"vw";

sparkle.style.top=
Math.random()*100+"vh";

sparkle.style.fontSize=
(Math.random()*12+12)+"px";

sparkle.style.opacity=".9";

sparkle.style.pointerEvents="none";

sparkle.style.animation=
"twinkle 2s infinite alternate";

sparkleContainer.appendChild(sparkle);

setTimeout(()=>{

sparkle.remove();

},3000);

}

setInterval(createSparkle,400);

// ============================================
// RANDOM SHOOTING STAR
// ============================================

const shootingStar =
document.querySelector(".shooting-star");

setInterval(()=>{

shootingStar.style.animation="none";

void shootingStar.offsetWidth;

shootingStar.style.animation="shoot 12s linear";

},15000);
// ============================================
// FINAL POLISH
// ============================================

// Fade transition helper
function fadeToPage(currentPage, nextPage, delay = 500){

    currentPage.style.opacity = "0";

    setTimeout(() => {

        currentPage.classList.remove("active");

        nextPage.classList.add("active");

        nextPage.style.opacity = "1";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, delay);

}

// ============================================
// GIFT ANIMATION
// ============================================

gift.addEventListener("mouseenter", () => {

    gift.style.transform = "scale(1.15) rotate(8deg)";

});

gift.addEventListener("mouseleave", () => {

    gift.style.transform = "";

});

// ============================================
// ENVELOPE ANIMATION
// ============================================

envelope.addEventListener("mouseenter", () => {

    envelope.style.transform = "scale(1.1)";

});

envelope.addEventListener("mouseleave", () => {

    envelope.style.transform = "";

});

// ============================================
// TYPING CURSOR
// ============================================

const cursor = document.createElement("span");

cursor.innerHTML = "|";

cursor.style.animation = "blink .8s infinite";

typing.after(cursor);

const blinkStyle = document.createElement("style");

blinkStyle.innerHTML = `
@keyframes blink{
0%,100%{opacity:1;}
50%{opacity:0;}
}
`;

document.head.appendChild(blinkStyle);

// Hide cursor after typing finishes
const oldType = type;

type = function(){

    if(index < message.length){

        typing.innerHTML += message.charAt(index);

        index++;

        setTimeout(type,35);

    }
    else{

        cursor.style.display = "none";

        setTimeout(()=>{

            showPage(page4);

        },2500);

    }

};

// ============================================
// STORY FADE EFFECT
// ============================================

const stories = document.querySelectorAll(".story");

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.style.opacity="1";
            entry.style.transform="translateY(0)";

        }

    });

},{threshold:0.4});

stories.forEach(story=>{

    story.style.opacity="0";
    story.style.transform="translateY(80px)";
    story.style.transition="1s";

    observer.observe(story);

});

// ============================================
// CERTIFICATE EFFECT
// ============================================

const certificate =
document.querySelector(".certificate");

if(certificate){

certificate.addEventListener("mousemove",(e)=>{

const rect = certificate.getBoundingClientRect();

const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

const rotateY = (x - rect.width/2)/30;
const rotateX = -(y - rect.height/2)/30;

certificate.style.transform =
`rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

});

certificate.addEventListener("mouseleave",()=>{

certificate.style.transform="rotateX(0) rotateY(0)";

});

}

// ============================================
// FRIENDSHIP CONSOLE MESSAGE 😄
// ============================================

console.log(
"%cHappy Friendship Day! 🌸",
"font-size:22px;color:#6b63ff;font-weight:bold;"
);

console.log(
"%cThanks for checking the console 😄",
"font-size:16px;color:#4ecdc4;"
);