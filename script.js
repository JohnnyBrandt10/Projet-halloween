// variable
let cachez = document.querySelectorAll('.cache');
let tet = document.querySelectorAll('.tete');
let scorebord = document.querySelector('.score');
let jeufin = false;
let score = 0;
let initcachez;

//fonction
function tetevue() {
  let timevue = teteheure(1000, 1300);
  let cachezalea = cachezaleatoire(cachez);
  cachezalea.classList.add('up');
  setTimeout(() => {
    if (!jeufin) {
      tetevue();
    }
    cachezalea.classList.remove('up');
  }, timevue);
}

function teteheure(min, max) {
  return Math.round(Math.random() * (max - min) + min);
}

function cachezaleatoire(cachez) {
  let selectalea = Math.floor(Math.random() * cachez.length);
  let cachezselect = cachez[selectalea];
  if (cachez == initcachez) {
    return cachezaleatoire(cachez);
  }
  return cachezselect;
}

tet.forEach((tete) => tete.addEventListener('click', AugmenteScore));

function AugmenteScore(event) {
  if (!event.isTrusted) return;
  score++;
  this.classList.remove('up');
  scorebord.textContent = score;
  playclick2();
}

function playclick2() {
  var odio = new Audio('son/shocked.mp3');
  odio.play();
}

function gamestart() {
  scorebord.textContent = 0;
  score = 0;
  jeufin = false;
  tetevue();
  setTimeout(() => {
    jeufin = true;
    setTimeout(() => {
      scorebord.textContent = 'End';
    }, 5000);
  }, 20000);
}

//fonction nom niveaux
var niv1 = 'Debutant - ';
var niv2 = 'Normal - ';
var niv3 = 'Expert';
var vitesse = 50;
var i = 0;
var j = 0;
var k = 0;

function NomNiv1() {
  if (i < niv1.length) {
    document.getElementById('demo1').innerHTML += niv1.charAt(i);
    i++;
    setTimeout(NomNiv1, vitesse);
  }
}

function NomNiv2() {
  if (j < niv2.length) {
    document.getElementById('demo2').innerHTML += niv2.charAt(j);
    j++;
    setTimeout(NomNiv2, vitesse);
  }
}

function NomNiv3() {
  if (k < niv3.length) {
    document.getElementById('demo3').innerHTML += niv3.charAt(k);
    k++;
    setTimeout(NomNiv3, vitesse);
  }
}

//Nom niveaux
document.getElementById('play').addEventListener('click', function () {
  playclick();
  NomNiv1();
  NomNiv2();
  NomNiv3();
  clickcache();
});

function playclick() {
  var audio = new Audio('son/click.mp3');
  audio.play();
}

//gamestart niv2 niv3
function gamestart2() {
  scorebord.textContent = 0;
  score = 0;
  jeufin = false;
  tetevue2();
  setTimeout(() => {
    jeufin = true;
    setTimeout(() => {
      scorebord.textContent = 'End';
    }, 5000);
  }, 20000);
}

function gamestart3() {
  scorebord.textContent = 0;
  score = 0;
  jeufin = false;
  tetevue3();
  setTimeout(() => {
    jeufin = true;
    setTimeout(() => {
      scorebord.textContent = 'End';
    }, 5000);
  }, 20000);
}

//tetevue niv2 niv3
function tetevue2() {
  let timevue = teteheure(600, 900);
  let cachezalea = cachezaleatoire(cachez);
  cachezalea.classList.add('up');
  setTimeout(() => {
    if (!jeufin) {
      tetevue2();
    }
    cachezalea.classList.remove('up');
  }, timevue);
}

function tetevue3() {
  let timevue = teteheure(400, 700);
  let cachezalea = cachezaleatoire(cachez);
  cachezalea.classList.add('up');
  setTimeout(() => {
    if (!jeufin) {
      tetevue3();
    }
    cachezalea.classList.remove('up');
  }, timevue);
}

//lance niveau difficulte
document.getElementById('demo1').addEventListener('click', function () {
  playclick();
  gamestart();
});
document.getElementById('demo2').addEventListener('click', function () {
  playclick();
  gamestart2();
});
document.getElementById('demo3').addEventListener('click', function () {
  playclick();
  gamestart3();
});

//fonction cache niveaux
function clickcache() {
  for (var i = 1; i <= 3; i++) {
    document.getElementById('demo' + i).addEventListener('click', function () {
      document.getElementById('demo1').style.display = 'none';
      document.getElementById('demo2').style.display = 'none';
      document.getElementById('demo3').style.display = 'none';
    });
  }
}
