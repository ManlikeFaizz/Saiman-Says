let gameSeq = [];
let userSeq = [];
let h2 = document.querySelector('h2');
let level = 0;
let started = false
let boxes = ['pink', 'lilac', 'gold', 'cyan'];
let body = document.querySelector('body');
let highScore = 0;
let score = 0;
let high = document.querySelector('.highscore');

document.addEventListener('keypress', ()=>{
    if(started == false){
        started = true;
        levelUp();
    }
})

function flash(box){
    box.classList.add('flash');
    setTimeout(() => {
        box.classList.remove('flash');
    }, 300);
}

function userFlash(box){
    box.classList.add('user-flash');
    setTimeout(() => {
        box.classList.remove('user-flash');
    }, 100);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randNum = Math.floor(Math.random() * 4);
    let randColor = boxes[randNum];
    let randBox = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    flash(randBox);
    // console.log(randNum);
    // console.log(randColor);
    // console.log(randBox);
}

function checkColor(inx){
    if(userSeq[inx] === gameSeq[inx]){
        if(userSeq.length == gameSeq.length){
            score++;
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game Over! <br>Your <b>Score</b> is ${level-1} <br>Press any key to start`;
        if(score > highScore){
            highScore = score;
        }
        high.innerText = `High Score: ${highScore}`
        wrong(body);
        reset();
    }
}

function wrong(bd){
    bd.classList.add('wrong');
        setTimeout(() => {
            bd.classList.remove('wrong')
        }, 500);
}

function btnpress(){
    console.log('box pressed!');
    userFlash(this);
    userSeq.push(`${this.id}`);
    console.log(userSeq);
    checkColor(userSeq.length-1);
}

let allboxes = document.querySelectorAll('.box');
for(box of allboxes){
    box.addEventListener('click', btnpress);
    // box.addEventListener('click', flash(box));
}

function reset() {
    started = false;
    level = 0;
    gameSeq=[];
    userSeq=[];
    score = 0;
}