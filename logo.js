let finderGAMER = document.getElementById("wholeGame")
let finderPOINTS = document.getElementById("score")
let logos = [
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/bmw-logo.svg",
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/mercedes-benz-logo.svg",
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/audi-logo.svg",
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/toyota-logo.svg",
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/volkswagen-logo.svg",
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/ford-logo.png",
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/honda-logo.png",
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/hyundai-logo.svg",
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/nissan-logo.svg",
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/ferrari-logo.svg",
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/porsche-logo.svg",
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/tesla-logo.svg",
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/renault-logo.svg",
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/peugeot-logo.svg",
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/chevrolet-logo.png",
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/lamborghini-logo.png",
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/volvo-logo.svg",
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/mazda-logo.svg",
  "https://cdn.jsdelivr.net/gh/vehiclespecs/brand-logos@main/kia-logo.svg"
];

let logo = [
  "https://cdn.simpleicons.org/instagram",
  "https://cdn.simpleicons.org/facebook",
  "https://cdn.simpleicons.org/tiktok",
  "https://cdn.simpleicons.org/youtube",
  "https://cdn.simpleicons.org/telegram",
  "https://cdn.simpleicons.org/whatsapp",
  "https://cdn.simpleicons.org/snapchat",
  "https://cdn.simpleicons.org/pinterest",

  "https://cdn.simpleicons.org/discord"
];
let log = [
  "https://cdn.simpleicons.org/python",
  "https://cdn.simpleicons.org/javascript",
  "https://cdn.simpleicons.org/html5",
  "https://cdn.simpleicons.org/css",
  
  "https://cdn.simpleicons.org/cplusplus",
  "https://cdn.simpleicons.org/c",
  "https://cdn.simpleicons.org/php",
  "https://cdn.simpleicons.org/typescript",
  "https://cdn.simpleicons.org/react",
  "https://cdn.simpleicons.org/node.js",
  "https://cdn.simpleicons.org/scratch",
  "https://cdn.simpleicons.org/github",
  
  "https://cdn.simpleicons.org/figma",
  "https://cdn.simpleicons.org/blender",
  "https://cdn.simpleicons.org/unity",
  "https://cdn.simpleicons.org/roblox",
  "https://cdn.simpleicons.org/mysql",
  "https://cdn.simpleicons.org/git"
];
let randomizer = Math.floor(Math.random()*3)
let points = 0
let time = 30
let live = 3
let startFalse = false
let nullforRandom = 0
let percent = 3.333
let finderLIVE = document.getElementById("lives")
let finderLINER = document.getElementById("liner")
let finderSTREAK = document.getElementById("streak")
let randomword=""

function checker(){


if(randomizer==0){
  randomword=logos[Math.floor(Math.random()*logos.length)]
}
if(randomizer==1){
  randomword=logo[Math.floor(Math.random()*logo.length)]
}
if(randomizer==2){
  randomword=log[Math.floor(Math.random()*log.length)]
}

finderGAMER.src=randomword
}
function car() {
  if(startFalse){
return
  }
  console.log(randomizer)
if(randomizer==0){
points++
finderPOINTS.innerHTML=points

}
else{
  live--
finderLIVE.innerHTML=live
}
randomizer=Math.floor(Math.random()*3)
checker()

}
function learning (){
  if(startFalse){
return
  }
  console.log(randomizer)
  if(randomizer==2){
    points++
finderPOINTS.innerHTML=points

  }
  else{
  live--
finderLIVE.innerHTML=live
}
  randomizer=Math.floor(Math.random()*3)
checker()
}
function socials (){
  if(startFalse){
return
  }
if(randomizer==1){
  points++
  finderPOINTS.innerHTML=points
}
else{
  live--
finderLIVE.innerHTML=live
}
randomizer=Math.floor(Math.random()*3)
checker()
}
checker()
console.log(randomizer)

function timer (){
  if(startFalse){
return
  }
time--
finderSTREAK.innerHTML=time
if(time<=0){
  startFalse=true
}
if(live==0){
  startFalse=true
}
}
setInterval(timer,1000)
function lineTime (){
 if(startFalse){
return
  }
  percent=percent+3.3333
  
    finderLINER.style.width=percent+"%"
    
}
setInterval(lineTime,1000)
