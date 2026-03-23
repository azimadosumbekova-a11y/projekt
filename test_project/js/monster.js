
let btnStart = document.querySelector("main .content-start button");
let theContentStart = document.querySelector("main .content-start");
let btnRestart = document.querySelector(
  "main .memory-game .info-memory-game .restart"
);
let countTimer = document.querySelector(
  "main .memory-game .info-memory-game .timer p span"
);
let nbrTries = document.querySelector(
  "main .memory-game .info-memory-game .tries p span"
);
let theCards = document.querySelector("main .content-memory-game .cards");
let AllCardsArray = [...theCards.children];

let theCard = document.querySelector("main .content-memory-game .cards .card");

let audioSame = document.getElementById("same");
let audioDifferent = document.getElementById("different");
let audioBackground = document.getElementById("back-naruto-song");
let audioLose = document.getElementById("lose");
let audioWin = document.getElementById("win");
let pName = document.querySelector(
  ".memory-game .info-memory-game .player p span"
);


btnStart.onclick = () => {
  Swal.fire({
    title: "Your Name!",
    text: "Write Your Name !",
    input: "text",
    showCancelButton: true,
    showCloseButton: true,
  }).then((result) => {
    if (result.value) {
      pName.innerHTML = result.value;
      theContentStart.style.display = "none";
      audioBackground.play();
      timer();
    } else {
      pName.innerHTML = "Unkown";
      theContentStart.style.display = "none";
      audioBackground.play();
      timer();
    }
  });
};


btnRestart.onclick = () => {
  location.reload();
};


function flipNow() {
  AllCardsArray.forEach((card, index) => {
    card.addEventListener("click", () => {
      flipCard(card);
    });
  });
}
flipNow();


let ArrFlippedCards;
function flipCard(cardClicked) {

  cardClicked.classList.add("flippedCard");
 
  ArrFlippedCards = AllCardsArray.filter((card, index) => {
    return card.classList.contains("flippedCard");
  });
  if (ArrFlippedCards.length == 2) {
  
    stopChoose(); 
    checkCardsSameDifferent(ArrFlippedCards[0], ArrFlippedCards[1]);
  }
}

function stopChoose() {
  theCards.classList.add("noClick");
  setTimeout(() => {
    theCards.classList.remove("noClick");
  }, 1000);
}

let numT = 0;
function checkCardsSameDifferent(cardOne, cardTwo) {
  if (cardOne.dataset.anime === cardTwo.dataset.anime) {
    setTimeout(() => {
      cardOne.classList.add("box-sha");
      cardTwo.classList.add("box-sha");
    }, 1000);
    cardOne.classList.remove("flippedCard");
    cardTwo.classList.remove("flippedCard");
    cardOne.classList.add("done");
    cardTwo.classList.add("done");

    audioSame.play();
  
    winGame(AllCardsArray);
  } else {
    setTimeout(() => {
      numT++;
      numT < 10
        ? (nbrTries.innerHTML = `0${parseInt(numT)}`)
        : (nbrTries.innerHTML = `${parseInt(numT)}`);
      if (numT > 14) {
    
        loseGame();
      }
      cardOne.classList.remove("flippedCard");
      cardTwo.classList.remove("flippedCard");
    
      audioDifferent.play();
    }, 1000);
  }
}
let time = 60;
function timer() {
  let timerInter = setInterval(() => {
    time--;
    time < 10
      ? (countTimer.innerHTML = `0${time}s`)
      : (countTimer.innerHTML = `${time}s`);
    if (time == 0) {
      clearInterval(timerInter);
     
      loseGame();
    }
  }, 1000);
}

let orderMarge = [...Array(AllCardsArray.length).keys()];
RandCards(orderMarge);
function orderCards() {
  AllCardsArray.forEach((card, index) => {
    card.style.order = orderMarge[index];
  });
}
orderCards();

function RandCards(arrCards) {
  let current = arrCards.length,
    rand;
  while (current > 0) {
    rand = Math.floor(Math.random() * current);
    current--;
    [arrCards[current], arrCards[rand]] = [arrCards[rand], arrCards[current]];
  }
  return arrCards;
}
function loseGame(numOfTries) {
  setTimeout(() => {
    audioBackground.pause();
    audioLose.play();
    Swal.fire({
      title: "Oops!",
      text: "You Lose - Game Over",
      icon: "error",
      confirmButtonText: "Ok",
    
      showCloseButton: true,
    });
    setTimeout(() => {
      location.reload();
    }, 4000);
  }, 1000);
}


function winGame(AllCards) {
  let numCardsDone = 0;
  AllCards.forEach((card, index) => {
    if (card.classList.contains("done")) {
      numCardsDone++;
      if (numCardsDone == AllCardsArray.length) {
        setTimeout(() => {
          audioBackground.pause();
          audioWin.play();
          Swal.fire({
            title: "Wow!",
            text: "You Win - Done ",
            icon: "success",
            confirmButtonText: "Ok",
            showCloseButton: true,
          });
          setTimeout(() => {
            location.reload();
          }, 4000);
        }, 1000);
      }
    }
  });
}
