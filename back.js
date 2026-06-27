var count = 0;

function createSpan(){
    const name = "proc_Generated_Span_";
    let newSpan = document.createElement("span");
    newSpan.textContent = " X ";
    newSpan.setAttribute("id",name+count);
    newSpan.classList.add("background");
    document.querySelector("body").prepend(newSpan);
    count++;
}

function backgroundGenerator(){
    var totalScreenArea = window.innerWidth * window.innerHeight;
    var textSize = 60 * (60+(16.67*2));
    var itterations = totalScreenArea/textSize;
    for(let i = 0; i<(itterations);i++){
        createSpan();
        // addSpanNode();
    }
}


function getRandomNumber(max,min){
    return Math.round(Math.random() * (max - min) + min);
}

function randomlyFlicker(){
    let curflick = document.getElementById("proc_Generated_Span_"+getRandomNumber(0,count-1));
    curflick.textContent = " O ";
    curflick.classList.add("background-flicker-b");
    curflick.classList.add("background-flicker-w");

    setTimeout(()=>{
    curflick.textContent = " X ";
    curflick.classList.remove("background-flicker-b");
    curflick.classList.remove("background-flicker-w");},200);

}


backgroundGenerator();
setInterval(randomlyFlicker, 5);