let noButton = document.getElementById("no");
let yesButton = document.getElementById("yes");
let message = document.getElementById("message");

let funnyTexts = [
"Arre No kyu? Prasad milega 🍬",
"Soch lo... Bhagwan dekh rahe hain 👀",
"Mandir ke bahar chai bhi piyenge ☕",
"Ek baar aur try kar0... No mat bol0 😭",
"Ye button pakad ke dikhao 😂"
];

noButton.addEventListener("mouseover", function(){

let x = Math.random()*300 - 150;
let y = Math.random()*300 - 150;

noButton.style.transform = `translate(${x}px, ${y}px)`;

let randomText = funnyTexts[Math.floor(Math.random()*funnyTexts.length)];

message.innerHTML = randomText;

});

yesButton.addEventListener("click", function(){

message.innerHTML =
"Yesss 😍 Mujhe pata tha tum mana nahi karoge! Chalo mandir chalte hain 🙏";

});
