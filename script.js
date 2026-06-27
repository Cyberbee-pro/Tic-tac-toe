var turn = 0;

var ScoreX = 0;
var ScoreY = 0;

var Xstate = [0,0,0,0,0,0,0,0,0];
var Ystate = [0,0,0,0,0,0,0,0,0];
var buttons = document.querySelectorAll(".emptyButt");

var winningPos = [[0,1,2],[3,4,5],[6,7,8],
                  [0,3,6],[1,4,7],[2,5,8],
                  [0,4,8],[2,4,6]];

function mapButtons(){
    buttons.forEach((element,index) =>{
        const spinnerFrames = ["-", "/", "|", "\\"];
        let currentFrameIndex = 0;
        setInterval(() => {
            if(!element.classList.contains("pressed")){
            element.textContent = spinnerFrames[currentFrameIndex];
            currentFrameIndex = (currentFrameIndex + 1) % spinnerFrames.length;}}, 60);
        element.addEventListener("click",()=>{
            // element.textContent = "X";
            processPlay(element,index);
            element.classList.add("pressed");
            if(isDraw()){
              showData.textContent = "Draw";
              setTimeout(()=>{
                play();
              },550);
            }
        });
    });
}


function rstButts() {
  buttons.forEach(element => {
    element.classList.remove("pressed");  
  });
  Xstate.fill(0);
  Ystate.fill(0);
}

var showData = document.querySelector(".text-box");
var showScore = document.querySelector(".Score");


function showTurn(){
    if(turn === 0){
        showData.textContent = "X's Turn";
    }else{
        showData.textContent = "O's Turn";
    }
}

function isWinning(array) {
  let positions=[];
  for(let i=0;i<array.length;i++){
    if(array[i]==1){
      positions.push(i);
    }
  }

  return winningPos.some((pos)=>{
    let flag = 0; 
    for(let i=0;i<pos.length;i++){
        if(positions.includes(pos[i])){
          flag++
        }
     }
    if(flag == 3){
      return true;
    }else{
      return false;
    }
  });  
}

function AreYouWiningSon(son) {
  if((son == 'x' || son == 'X')&& isWinning(Xstate)){
    ScoreX++;
    showData.textContent = "X won";
    setTimeout(() => {
      play();
    }, 1000);
  }else if((son == 'y'|| son == 'Y') && isWinning(Ystate)){
      ScoreY++;

    showData.textContent = "O won";
    setTimeout(() => {
      play();
    }, 1000);

  }else if(son != 'y'&& son != 'Y' && son != 'x' && son != 'X'){
    console.log(`who the hell is ${son} brother`);
  }
}

function switchTurn(){
   if(turn === 0){
     turn = 1;
   }else{
     turn = 0;
   }
}



function isDraw() {
  if(isFullFilled()){
    if(!isWinning(Xstate) && !isWinning(Ystate)){
      return true;
    }
  }else{
    return false;
  }
}



function isFullFilled() {
  let count = 0;
  for(let i = 0; i<buttons.length;i++){
    if(buttons[i].classList.contains("pressed")){
    count++
    }
  }
  if(count == buttons.length){
    return true;
  }else{
    return false;
  }

}


function processPlay(element,index){
  if(element.classList.contains("pressed")){
    return;
  }
  if(turn === 0){
    Xstate[index] = 1;
    element.textContent = "X";
    switchTurn();
    AreYouWiningSon('x');
  }else{
    Ystate[index] = 1;
    element.textContent = "O";
    switchTurn();
    AreYouWiningSon('y');
  }
  if(isWinning(Xstate) || isWinning(Ystate)){
    setTimeout(showTurn,1000);
  }else{
    showTurn();
  }

}

var rstBtn = document.querySelector("#board");

rstBtn.addEventListener("click",rstButts);


function play(){
    
    showTurn();
    showScore.textContent = ("X Score : " + ScoreX + " O Score : " + ScoreY);
    rstButts();
}


mapButtons();
play();

var rstgme = document.querySelector('#Game');
rstgme.addEventListener("click",resetGame);

function resetGame() {
    rstButts();
    ScoreX = 0;
    ScoreY= 0;
    play();
}




