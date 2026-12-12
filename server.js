var s1 = document.getElementById("screen1");
var s2 = document.getElementById("screen2");
var s3 = document.getElementById("screen3");
var s4 = document.getElementById("screen4");

function goScreen(num){
    s1.classList.remove("show");
    s2.classList.remove("show");
    s3.classList.remove("show");
    s4.classList.remove("show");

    if (num == 1){ s1.classList.add("show"); }
    if (num == 2){ s2.classList.add("show"); }
    if (num == 3){ s3.classList.add("show"); }
    if (num == 4){ s4.classList.add("show"); }
}

function showPassword() {
    document.getElementById("passDiv").classList.remove("hidden");
    document.getElementById("hintText").innerText ="Enter password or click arrow";
    document.getElementById("myPass").focus();
}
setTimeout(function () {
    goScreen(2);
},4000);
function loginNow(){
    playMusic();
    goScreen(3);
     var msg = document.getElementById("waitText");
     msg.innerText = "Loading your personal settings...";
     setTimeout(() => {
        msg.innerText = "Applying desktop theme...";
     }, 1400);

     setTimeout(() => {
        goScreen(4);
    document.getElementById("passDiv").classList.add("hidden");
    document.getElementById("myPass").value = "";
     }, 2800);
}

function bootAgain(){
    hideStartMenu();
    goScreen(1);
    setTimeout(function (){
        goScreen(2);
    },4000);
}

function goLogin() {
    hideStartMenu();
    goScreen(2);
}

function toggleMenu(e) {
    e.stopPropagation();
    var menu = document.getElementById("menuPopup");
    menu.classList.toggle("hidden");
}

function hideStartMenu() {
  document.getElementById("menuPopup").classList.add("hidden");
}


var layer = 10;

function showWin(id) {
  var win = document.getElementById(id);
  win.classList.remove("hidden");
  layer++;
  win.style.zIndex = layer;
  hideStartMenu();
}

function hideWin(id) {
  document.getElementById(id).classList.add("hidden");
}

function dragBox(boxId,barId) {
    var box = document.getElementById(boxId);
    var bar = document.getElementById(barId);
    var moving = false;
    var x = 0;
    var y = 0;

    box.onmousedown = function () {
        layer++;
        box.style.zIndex = layer;
    };
    bar.onmousedown = function (e) {
        moving = true;
        x= e.clientX - box.offsetLeft;
        y= e.clientY- box.offsetTop;
    };

    document.addEventListener("mousemove",function(e){
        if(moving == true){
            box.style.left = (e.clientX - x) + "px";
            box.style.top = (e.clientY - y) + "px";
        }
    });
    document.addEventListener("mouseup",function(){
        moving = false;
    });

}
dragBox("noteWin", "noteDrag");
dragBox("compWin", "compDrag");

function playMusic() {
  try {
    var ctx = new (window.AudioContext || window.webkitAudioContext)();
    var tones = [311.13, 466.16, 622.25, 932.33, 698.46, 932.33];
    var delays = [0, 0.22, 0.44, 0.66, 0.95, 1.25];

    for (var i = 0; i < tones.length; i++) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(tones[i], ctx.currentTime + delays[i]);

      gain.gain.setValueAtTime(0.001, ctx.currentTime + delays[i]);
      gain.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + delays[i] + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delays[i] + 1.8);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + delays[i]);
      osc.stop(ctx.currentTime + delays[i] + 1.9);
    }
  } catch (e) {
    console.log("No audio");
  }
}

function showClock() {
    var d= new Date();
    var t = d.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});
    document.getElementById("myClock").innerText = t;
}

setInterval(showClock,1000);
showClock();
