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

function dragBox(boxId,barID) {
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
    }
}