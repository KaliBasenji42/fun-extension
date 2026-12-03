
let fun = {}; // Fun object

fun.key = `
1 - Hello
2 - Spin
3 - Random
# - Repeated Random
4 - Random+
$ - Repeated Random+
5 - BG Color
6 - Toggle Explosions (Press 'b')
7 - Summon Rainbow Rat (Press 'c' to toggle bagels)
& - Summon 100 Rainbow Rats
`;

fun.elems = []; // Effected elements
fun.trigger1 = '$'; // First trigger
fun.triggered1 = false;
fun.trigger2 = '@'; // Second trigger
fun.triggered2 = false;
fun.mouseX = 0; // Mouse Position
fun.mouseY = 0;

fun.load = function() { // Select effected elements
  fun.elems = document.querySelectorAll('body *');
}
fun.load(); // Call load

fun.spinRotate = 0; // Initial degrees

fun.spinSheet = new CSSStyleSheet ();
fun.spinSheet.replace(`
body * {
  transition: rotate 5s linear;
}
`); // Spin Style Sheet

fun.spin = function() {
  
  console.log('Spin!'); // Log
  
  fun.spinRotate += 180; // Add 180 deg
  
  for(let i = 0; i < fun.elems.length; i++) { // For each element...
    fun.elems[i].style.rotate = '' + fun.spinRotate + 'deg'; // ...set style
  }
  
}

fun.randomScale = 100; // Max pixel movement
fun.randomFirst = true; // First call?

fun.randomSheet = new CSSStyleSheet ();
fun.randomSheet.replace(`
body * {
  position: relative;
  transition: left 2s linear, top 2s linear;
  left: 0;
  top: 0;
}
`); // Random Style Sheet

fun.random = function(first = false) {
  // first: Is first call, should set left and top to 0
  
  console.log('Random!'); // Log
  
  for(let i = 0; i < fun.elems.length; i++) { // For each element
    
    let elem = fun.elems[i]; // Element
    
    // Get Current
    
    let left = parseInt('0' + elem.style.left);
    let top = parseInt('0' + elem.style.top);
    
    // Add Random
    
    left += (Math.floor(Math.random() * fun.randomScale) * 2) - fun.randomScale;
    top += (Math.floor(Math.random() * fun.randomScale) * 2) - fun.randomScale;
    
    // First
    
    if(first) {
      left = 0;
      top = 0;
    }
    
    // Set Style
    
    elem.style.left = '' + left + 'px';
    elem.style.top = '' + top + 'px';
    
  }
  
}

fun.randomPlusScale = 100; // Max pixel movement
fun.randomPlusScaleDeg = 90; // Max degree movement
fun.randomPlusFirst = true; // First call?

fun.randomPlusSheet = new CSSStyleSheet ();
fun.randomPlusSheet.replace(`
body * {
  position: relative;
  transition: left 2s linear, top 2s linear, rotate 2s;
  left: 0;
  top: 0;
  rotate: 0;
}
`); // Random Plus Style Sheet

fun.randomPlus = function(first = false) {
  // first: Is first call, should set left and top to 0
  
  console.log('Random+!'); // Log
  
  for(let i = 0; i < fun.elems.length; i++) { // For each element
    
    let elem = fun.elems[i]; // Element
    
    // Get Current
    
    let left = parseInt('0' + elem.style.left);
    let top = parseInt('0' + elem.style.top);
    let rotate = parseInt('0' + elem.style.rotate);
    
    // Add Random
    
    left += (Math.floor(Math.random() * fun.randomPlusScale) * 2) - fun.randomPlusScale;
    top += (Math.floor(Math.random() * fun.randomPlusScale) * 2) - fun.randomPlusScale;
    rotate += (Math.floor(Math.random() * fun.randomPlusScaleDeg) * 2) - fun.randomPlusScaleDeg;
    
    // First
    
    if(first) {
      left = 0;
      top = 0;
      rotate = 0;
    }
    
    // Set Style
    
    elem.style.left = '' + left + 'px';
    elem.style.top = '' + top + 'px';
    elem.style.rotate = '' + rotate + 'deg';
    
  }
  
}

fun.BGColorDelay = 50; // Delay based on element

fun.BGColorSheet = new CSSStyleSheet ();
fun.BGColorSheet.replace(`
body * {
  transition: background-color 1s;
}
`); // BG Color Style Sheet

fun.BGColor = function() {
  
  console.log('BG Color'); // Log
  
  for(let i = 0; i < fun.elems.length; i++) { // For each color
    
    let elem = fun.elems[i]; // Element
    
    // Red
    
    setTimeout(() => {
      elem.style.backgroundColor = 'rgb(255,0,0)';
    }, i * fun.BGColorDelay);
    
    // Yellow
    
    setTimeout(() => {
      elem.style.backgroundColor = 'rgb(255,255,0)';
    }, 1000 + i * fun.BGColorDelay);
    
    // Green
    
    setTimeout(() => {
      elem.style.backgroundColor = 'rgb(0,255,0)';
    }, 2000 + i * fun.BGColorDelay);
    
    // Cyan
    
    setTimeout(() => {
      elem.style.backgroundColor = 'rgb(0,255,255)';
    }, 3000 + i * fun.BGColorDelay);
    
    // Blue
    
    setTimeout(() => {
      elem.style.backgroundColor = 'rgb(0,0,255)';
    }, 4000 + i * fun.BGColorDelay);
    
    // Blue
    
    setTimeout(() => {
      elem.style.backgroundColor = 'rgb(255,0,255)';
    }, 5000 + i * fun.BGColorDelay);
    
  }
  
}

fun.explosionActive = false; // Whether it active
fun.explosionShakeScale = 4; // Max pixel movement
fun.explosionShakeScaleDeg = 0; // Max degree movement
fun.explosionSheet = new CSSStyleSheet ();
fun.explosionSheet.replace(`
body * {
  position: relative;
  transition: left 0.1s linear, top 0.1s linear, rotate 0.1s;
  left: 0;
  top: 0;
  rotate: 0;
}
`); // Explosion Style Sheet

fun.explosionStart = function() {
  console.log('Explosion Start'); // Log
  
  for(let i = 0; i < fun.elems.length; i++) { // For each element
    
    let elem = fun.elems[i]; // Element
    
    // Initial Values
    
    let left = 0;
    let top = 0;
    let rotate = 0;
    
    // Set Style
    
    elem.style.left = '' + left + 'px';
    elem.style.top = '' + top + 'px';
    elem.style.rotate = '' + rotate + 'deg';
    
  }
  
}

fun.explosionShake = function(reset = false) {
  
  for(let i = 0; i < fun.elems.length; i++) { // For each element
    
    let elem = fun.elems[i]; // Element
    
    // Get Current
    
    let left = parseInt('0' + elem.style.left);
    let top = parseInt('0' + elem.style.top);
    let rotate = parseInt('0' + elem.style.rotate);
    
    // Add Random
    
    left += (Math.floor(Math.random() * fun.explosionShakeScale) * 2) - fun.explosionShakeScale;
    top += (Math.floor(Math.random() * fun.explosionShakeScale) * 2) - fun.explosionShakeScale;
    rotate += (Math.floor(Math.random() * fun.explosionShakeScaleDeg) * 2) - fun.explosionShakeScaleDeg;
    
    // Reset
    
    if(reset) {
      left = 0;
      top = 0;
      rotate = 0;
    }
    
    // Set Style
    
    elem.style.left = '' + left + 'px';
    elem.style.top = '' + top + 'px';
    elem.style.rotate = '' + rotate + 'deg';
    
  }
  
}

fun.explosion = function(xPos, yPos) {
  
  console.log('Explosion at: (' + xPos + ', ' + yPos + ')!'); // Log
  
  // Play Audio
  
  //let rootDir = window.location.href.search('project') < 0; // Whether we are on the homepage
  //console.log('Homepage: ' + rootDir);
  
  let boom; // Boom audio
  let boomFile = 'https://kalibasenji.xeroideas.org/assets/audio/boom.mp3'; // File Path
  if(Math.random() < 0.1) boomFile = 'https://kalibasenji.xeroideas.org/assets/audio/meow.mp3'; // Goofy Boom (Rare)
  
  //if(rootDir) boom = new Audio(boomFile);
  boom = new Audio(boomFile);
  //else boom = new Audio('../../' + boomFile);
  boom.play();
  
  // Create Explosion
  
  let explosionMarkElem = document.createElement('div'); // Soot mark
  explosionMarkElem.style = `
    position: absolute;
    overflow: hidden;
    z-index: -1;
    
    background-image: radial-gradient(circle, rgba(64, 64, 64, 1), rgba(64, 64, 64, 0) 50%);
    color: rgb(64, 64, 64);
    opacity: 0;
    
    width: 16rem;
    height: 16rem;
    border-radius: 8rem;
    
    line-height: 16rem;
    text-align: center;
    font-size: 8rem;
    
    transition: opacity 1s;
  `;
  explosionMarkElem.style.left = 'calc(' + xPos + 'px - 8rem)';
  explosionMarkElem.style.top = 'calc(' + yPos + 'px - 8rem)';
  explosionMarkElem.innerHTML = '✶'
  explosionMarkElem.style.rotate = '' + (Math.random() * 360) + 'deg';
  document.querySelector('body').appendChild(explosionMarkElem);
  window.setTimeout(() => { // Appear after later
    explosionMarkElem.style.opacity = '1';
  }, 500);
  
  let explosionFlashElem = document.createElement('div'); // Flash
  explosionFlashElem.style = `
    position: absolute;
    overflow: hidden;
    z-index: 1000;
    
    background-color: rgb(255, 255, 255);
    opacity: 0.5;
    
    width: 1rem;
    height: 1rem;
    border-radius: 0.5rem;
    
    transition: transform 1s, opacity 1s;
  `;
  explosionFlashElem.style.left = 'calc(' + xPos + 'px - 0.5rem)';
  explosionFlashElem.style.top = 'calc(' + yPos + 'px - 0.5rem)';
  document.querySelector('body').appendChild(explosionFlashElem);
  window.setTimeout(() => { // Animation
    explosionFlashElem.style.transform = 'scale(1000)';
    explosionFlashElem.style.opacity = '0';
  }, 100);
  window.setTimeout(() => { // Remove
    explosionFlashElem.remove();
  }, 1500);
  
  let explosionSmokeElem = document.createElement('div'); // Smoke
  explosionSmokeElem.style = `
    position: absolute;
    overflow: hidden;
    
    background-color: rgb(255, 128, 0);
    opacity: 0.5;
    
    width: 1rem;
    height: 1rem;
    border-radius: 0.5rem;
    
    transition-timing-function: ease-out;
    transition: background-color 3s, transform 3s, opacity 3s;
  `;
  explosionSmokeElem.style.left = 'calc(' + xPos + 'px - 0.5rem)';
  explosionSmokeElem.style.top = 'calc(' + yPos + 'px - 0.5rem)';
  document.querySelector('body').appendChild(explosionSmokeElem);
  window.setTimeout(() => { // Animation
    explosionSmokeElem.style.transform = 'scale(40)';
    explosionSmokeElem.style.opacity = '0';
    explosionSmokeElem.style.backgroundColor = 'rgb(0, 0, 0)';
  }, 100);
  window.setTimeout(() => { // Remove
    explosionSmokeElem.remove();
  }, 3500);
  
  let explosionEmojiElem = document.createElement('div'); // Emoji
  explosionEmojiElem.style = `
    position: absolute;
    overflow: hidden;
    
    opacity: 1;
    
    width: 4rem;
    height: 4rem;
    border-radius: 2rem;
    rotate: 0deg;
    
    line-height: 4rem;
    text-align: center;
    font-size: 1rem;
    
    transition-timing-function: ease-out;
    transition: transform 3s, opacity 3s, rotate 3s;
  `;
  explosionEmojiElem.style.left = 'calc(' + xPos + 'px - 2rem)';
  explosionEmojiElem.style.top = 'calc(' + yPos + 'px - 2rem)';
  explosionEmojiElem.innerHTML = '💥'
  document.querySelector('body').appendChild(explosionEmojiElem);
  window.setTimeout(() => { // Animation
    explosionEmojiElem.style.transform = 'scale(20)';
    explosionEmojiElem.style.opacity = '0';
    explosionEmojiElem.style.rotate = '' + (Math.random() * 720 - 360) + 'deg';
  }, 100);
  window.setTimeout(() => { // Remove
    explosionEmojiElem.remove();
  }, 3500);
  
}

fun.ratActive = false; // Wether it has been activated
fun.ratBagelsActive = false; // Wether bagels are active
fun.ratImagePath = 'https://kalibasenji.xeroideas.org/projects/c/assets/images/'; // Path to rat images
fun.ratBagelsImage = 'Bagels.png'; // File name of bagels image
fun.ratImages = [
  'Rat1.png',
  'Rat2.png',
  'Rat3.png',
  'Rat4.png',
  'Rat5.png',
  'Rat6.png',
  'Rat7.png',
  'Rat8.png',
  'Rat9.png'
]; // File names of rat images
fun.ratAspectRatios = [
  '1570 / 1223',
  '495 / 1271',
  '1968 / 1526',
  '960 / 565',
  '940 / 564',
  '425 / 204',
  '999 / 799',
  '862 / 428',
  '400 / 219'
]; // Rat images' aspect ratios
fun.ratSheet = new CSSStyleSheet ();
fun.ratSheet.replace(`
.rat-cont {
  position: fixed;
  margin: 0;
  padding: 0;
  
  top: -10vh;
  left: -10vw;
  width: 5vw;
  
  transition: top 4s linear, left 4s linear, rotate 4s linear, transform 4s linear;
  
  background-image: radial-gradient(rgba(0,0,255,0.6) 40%, rgba(0,255,255,0.3),rgba(0,0,0,0) 80%);
  
  animation-name: rainbowI;
  animation-duration: 10s;
  animation-iteration-count: infinite;
  animation-timing-function: linear;
}

.rat-cont * {
  position: absolute;
  
  width: 100%;
  height: 100%;
}

@keyframes rainbowI {
  0% {filter: hue-rotate(0deg) saturate(4);}
  100% {filter: hue-rotate(360deg) saturate(4);}
}

#bagels {
  display: none;
  position: fixed;
  
  transition: none !important;
  
  top: 0;
  left: 0;
  
  width: 5vw;
  aspect-ratio: 429 / 286;
}
`); // Explosion Style Sheet

fun.ratMovement = function(elem, margin) {
  
  if(fun.ratBagelsActive) { // Move to bagels
    elem.style.left = '' + fun.mouseX + 'px';
    elem.style.top = '' + fun.mouseY + 'px';
  }
  else { // Random
    elem.style.left = '' + Math.random() * (100 - margin) + 'vw';
    elem.style.top = '' + Math.random() * (100 - margin) + 'vh';
  }
  
  elem.style.rotate = '' + Math.floor(Math.random() * (360 * 4)) + 'deg';
  
  elem.style.transform = 'scale(' + (Math.random() + 1) + ',' + (Math.random() + 1) + ')';
  
}

fun.ratInitBagels = function() {
  
  // Image Path
  
  //let rootDir = window.location.href.search('project') < 0; // Whether we are on the homepage
  
  let bagelsImageSrc = fun.ratImagePath + fun.ratBagelsImage; // Image source
  //if(!rootDir) bagelsImageSrc = '../../' + bagelsImageSrc;
  
  console.log('Init Bagels (' + bagelsImageSrc + ')'); // Log
  
  // Element
  
  fun.bagelsElem = document.createElement('img'); // Create bagels image elem
  fun.bagelsElem.id = 'bagels'; // ID
  document.querySelector('body').appendChild(fun.bagelsElem); // Add to body
  fun.bagelsElem.src = bagelsImageSrc; // Set image source
  fun.bagelsElem.alt = bagelsImageSrc; // Set image alt
  
}

fun.rat = function(index = -1) {
  // index is a specific index of a rat image. If out of range: Random
  
  // Image Path
  
  if(index < 0 || index >= fun.ratImages.length) { // Out of range
    index = Math.floor(Math.random() * fun.ratImages.length); // Random
  }
  
  //let rootDir = window.location.href.search('project') < 0; // Whether we are on the homepage
  
  let ratImageSrc = fun.ratImagePath + fun.ratImages[index]; // Image source
  //if(!rootDir) ratImageSrc = '../../' + ratImageSrc;
  
  console.log('Summoned Rainbow Rat (' + ratImageSrc + ')'); // Log
  
  // Element
  
  let ratElem = document.createElement('div'); // Create rat container elem
  ratElem.className = 'rat-cont'; // Class
  ratElem.style.aspectRatio = fun.ratAspectRatios[index]; // Set aspect ratio
  document.querySelector('body').appendChild(ratElem); // Add to body
  
  let ratImage = document.createElement('img'); // Create rat image elem
  ratElem.appendChild(ratImage); // Add to rat container
  ratImage.src = ratImageSrc; // Set image source
  ratImage.alt = ratImageSrc; // Set image alt
  
  // Movement
  
  let interval = setInterval(fun.ratMovement, 4000, ratElem, 5);
  
}

document.addEventListener('keypress', function() {
  
  // h - Key/Help
  
  if(event.key == 'h' && fun.triggered2) {
    
    window.alert(fun.key);
    
  }
  
  // 1 - Hello!
  
  if(event.key == '1' && fun.triggered2) {
    
    window.alert('Hello!\nTry pressing "$@" followed by different numbers :P\n"$@h" for key');
    
  }
  
  // 2 - Spin
  
  if(event.key == '2' && fun.triggered2) {
    
    document.adoptedStyleSheets.push(fun.spinSheet); // Add style sheet
    
    fun.spin(); // First 180
    window.setTimeout(fun.spin, 5 * 1000); // Last 180
    
    window.setTimeout(() => {
        fun.spinRunning = false; // Allow next trigger
        document.adoptedStyleSheets.pop(fun.spinSheet); // Remove style sheet
    }, 5 * 1000 * 2);
    
  }
  
  // 3 - Random
  
  if(event.key == '3' && fun.triggered2) {
    
    document.adoptedStyleSheets.push(fun.randomSheet); // Add style sheet
    
    if(fun.randomFirst) fun.random(true); // First call
    
    window.setTimeout(fun.random, 100); // Call
    
  }
  
  // 3 & Shift (#) - Repeated Random
  
  if(event.key == '#' && fun.triggered2) {
    
    document.adoptedStyleSheets.push(fun.randomSheet); // Add style sheet
    
    fun.random(true); // First call
    
    window.setInterval(fun.random, 2 * 1000); // Call
    
  }
  
  // 4 - Random+
  
  if(event.key == '4' && fun.triggered2) {
    
    document.adoptedStyleSheets.push(fun.randomPlusSheet); // Add style sheet
    
    if(fun.randomPlusFirst) fun.randomPlus(true); // First call
    
    window.setTimeout(fun.randomPlus, 100); // Call
    
  }
  
  // 4 & Shift ($) - Repeated Random+
  
  if(event.key == '$' && fun.triggered2) {
    
    document.adoptedStyleSheets.push(fun.randomPlusSheet); // Add style sheet
    
    fun.randomPlus(true); // First call
    
    window.setInterval(fun.randomPlus, 2 * 1000); // Call
    
  }
  
  // 5 - BG Color
  
  if(event.key == '5' && fun.triggered2) {
    
    document.adoptedStyleSheets.push(fun.BGColorSheet); // Add style sheet
    
    fun.BGColor(); // First call
    
    window.setInterval(fun.BGColor, 6 * 1000); // Repeated Call
    
  }
  
  // 6 - Explosions
  
  if(event.key == '6' && fun.triggered2) { // Setup
    
    document.adoptedStyleSheets.push(fun.randomPlusSheet); // Add style sheet
    
    fun.explosionActive = !fun.explosionActive; // Activate
    
    console.log('Explosions Active: ' + fun.explosionActive); // Log
    
    if(fun.explosionActive) fun.explosionStart(); // Start
    
  }
  
  if(event.key == 'b' && fun.explosionActive) { // Explosion
    
    fun.explosion(fun.mouseX, fun.mouseY); // Call
    
    // Shake
    
    let shakeInterval = window.setInterval(fun.explosionShake, 100); // Shake
    window.setTimeout(() => {
      clearInterval(shakeInterval);
      fun.explosionShake(true);
    }, 1000); // Stop
    
  }
  
  // 7 - Rainbow Rat
  
  if(event.key == '7' && fun.triggered2) {
    
    document.adoptedStyleSheets.push(fun.ratSheet); // Add style sheet
    
    if(!fun.ratActive) fun.ratInitBagels(); // Initiate bagels if first call
    
    fun.ratActive = true; // Activate
    
    fun.rat(); // Call
    
  }
  
  if(event.key == '&' && fun.triggered2) {
    
    document.adoptedStyleSheets.push(fun.ratSheet); // Add style sheet
    
    if(!fun.ratActive) fun.ratInitBagels(); // Initiate bagels if first call
    
    fun.ratActive = true; // Activate
    
    for(let i = 0; i < 100; i++) { // Repeated call
      setTimeout(fun.rat, 100*i);
    }
  }
  
  if(event.key == 'c' && fun.ratActive) { // Toggle Bagels
    
    fun.ratBagelsActive = !fun.ratBagelsActive; // Toggle
    
    if(fun.ratBagelsActive) fun.bagelsElem.style.display = 'block';
    else fun.bagelsElem.style.display = 'none';
    
    console.log('Bagels Active: ' + fun.ratBagelsActive); // Log
    
  }
  
  // Trigger 2
  
  if(event.key == fun.trigger2 && fun.triggered1) fun.triggered2 = true;
  else fun.triggered2 = false;
  
  // Trigger 1
  
  if(event.key == fun.trigger1) fun.triggered1 = true;
  else fun.triggered1 = false;
  
});

document.addEventListener('mousemove', function() {
  
  if(fun.explosionActive) {
    fun.mouseX = event.pageX;
    fun.mouseY = event.pageY;
  }
  
  if(fun.ratBagelsActive) {
    fun.mouseX = event.clientX;
    fun.mouseY = event.clientY;
    
    fun.bagelsElem.style.left = 'calc(' + fun.mouseX + 'px - 2.5vw)';
    fun.bagelsElem.style.top = 'calc(' + fun.mouseY + 'px - 4vw)';
  }
  
});
