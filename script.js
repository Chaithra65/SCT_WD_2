let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;
let running = false;

const hrs = document.getElementById("hours");
const mins = document.getElementById("minutes");
const secs = document.getElementById("seconds");
const millisecs = document.getElementById("milliseconds");

const lapsContainer = document.getElementById("laps");

/* Update Stopwatch */

function updateStopwatch(){

    milliseconds++;

    if(milliseconds == 100){
        milliseconds = 0;
        seconds++;
    }

    if(seconds == 60){
        seconds = 0;
        minutes++;
    }

    if(minutes == 60){
        minutes = 0;
        hours++;
    }

    hrs.innerHTML = hours < 10 ? "0" + hours : hours;

    mins.innerHTML = minutes < 10 ? "0" + minutes : minutes;

    secs.innerHTML = seconds < 10 ? "0" + seconds : seconds;

    millisecs.innerHTML =
    milliseconds < 10 ? "0" + milliseconds : milliseconds;

}

/* Start */

document.getElementById("start").onclick = () => {

    if(!running){

        timer = setInterval(updateStopwatch,10);

        running = true;
    }

};

/* Pause */

document.getElementById("pause").onclick = () => {

    clearInterval(timer);

    running = false;

};

/* Reset */

document.getElementById("reset").onclick = () => {

    clearInterval(timer);

    running = false;

    milliseconds = 0;
    seconds = 0;
    minutes = 0;
    hours = 0;

    hrs.innerHTML = "00";
    mins.innerHTML = "00";
    secs.innerHTML = "00";
    millisecs.innerHTML = "00";

    lapsContainer.innerHTML = "";

};

/* Lap */

document.getElementById("lap").onclick = () => {

    if(running){

        const lapItem = document.createElement("li");

        lapItem.innerHTML = `
        <span>Lap ${lapsContainer.children.length + 1}</span>
        <span>
        ${hrs.innerHTML} :
        ${mins.innerHTML} :
        ${secs.innerHTML} :
        ${millisecs.innerHTML}
        </span>
        `;

        lapsContainer.prepend(lapItem);
    }

};

/* Keyboard Shortcuts */

document.addEventListener("keydown",(e)=>{

    if(e.code === "Space"){

        e.preventDefault();

        if(running){

            clearInterval(timer);

            running = false;

        }else{

            timer = setInterval(updateStopwatch,10);

            running = true;
        }

    }

    if(e.key === "r"){

        clearInterval(timer);

        running = false;

        milliseconds = 0;
        seconds = 0;
        minutes = 0;
        hours = 0;

        hrs.innerHTML = "00";
        mins.innerHTML = "00";
        secs.innerHTML = "00";
        millisecs.innerHTML = "00";

        lapsContainer.innerHTML = "";
    }

});