const countdown = document.getElementById('countdown');
const startButton = document.getElementById('start');
const stopButton = document.getElementById('stop');
const resetButton = document.getElementById('reset');

let time
let remainingTime = 0 

// criando a contagem na tela pelo o JS 
function updateCountdown (){
    let minutes = Math.floor(remainingTime / 60) // dividiaar o tempo total em segundos 
    let seconds = remainingTime % 60 // isso e o resto do tempo que sobrou 
    countdown.textContent = `${minutes} : ${seconds < 10 ? '0' : ''}${seconds}`; //operdor ternario 
    // isso em cima loan e como se fosse um IF e else  EX( se o numero for menor que 10 coloque o 0 se não deixa em branco)
}

// criando as funções para os buttons 
function startCountdown (){ 
    time = setInterval(function(){
        if (remainingTime > 0) {
            remainingTime--;
            updateCountdown()
        }
        else{ stopCountdown()

        }
    },1000)
}
function stopCountdown(){
    clearInterval (time)
}

function resetCountdown (){
    stopCountdown();
    remainingTime = 0 
    updateCountdown();
}

// adcionando as funções nos buttons 
startButton.addEventListener('click', function(){
    remainingTime= 5 * 60; // = 5 minutos
    startCountdown(); 
})
stopButton.addEventListener('click', function() {
  stopCountdown();
});

resetButton.addEventListener('click', function() {
  resetCountdown();
});