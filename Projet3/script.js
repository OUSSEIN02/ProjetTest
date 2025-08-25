 
 const clockEl = document.getElementById('clock');
 const timerEl = document.getElementById('timer');
 const minutesInput = document.getElementById('minutes');
 const secondsInput = document.getElementById('seconds');
 const startBtn = document.getElementById('start-btn');
 const pauseBtn = document.getElementById('pause-btn');
 const resetBtn = document.getElementById('reset-btn');
 const themeToggle = document.getElementById('theme-toggle');
 const alertSound = document.getElementById('alert-sound');
 

 function updateClock() {
   const now = new Date();
   const hours = String(now.getHours()).padStart(2, '0');
   const minutes = String(now.getMinutes()).padStart(2, '0');
   const seconds = String(now.getSeconds()).padStart(2, '0');
   clockEl.textContent = `${hours}:${minutes}:${seconds}`;
 }
 setInterval(updateClock, 1000);
 updateClock(); 
 

 let timer;
 let totalSeconds = 0;
 let isRunning = false;
 
 function updateTimerDisplay() {
   const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
   const secs = String(totalSeconds % 60).padStart(2, '0');
   timerEl.textContent = `${mins}:${secs}`;
 }
 
 function startTimer() {
   if (isRunning) return;
 
   if (totalSeconds <= 0) {
     const mins = parseInt(minutesInput.value) || 0;
     const secs = parseInt(secondsInput.value) || 0;
     totalSeconds = mins * 60 + secs;
 
     if (totalSeconds <= 0) {
       alert("Veuillez entrer une durée valide.");
       return;
     }
   }
 
   isRunning = true;
   timer = setInterval(() => {
     totalSeconds--;
 
     updateTimerDisplay();
 
     if (totalSeconds <= 0) {
       clearInterval(timer);
       isRunning = false;
       timerEl.classList.add('alert');
       alertSound.play();
       setTimeout(() => {
         alert("Temps écoulé !");
         resetTimer();
       }, 500);
     }
   }, 1000);
 }
 
 function pauseTimer() {
   if (!isRunning) return;
   clearInterval(timer);
   isRunning = false;
 }
 
 function resetTimer() {
   clearInterval(timer);
   isRunning = false;
   totalSeconds = 0;
   updateTimerDisplay();
   timerEl.classList.remove('alert');
   minutesInput.value = '';
   secondsInput.value = '';
 }
 

 startBtn.addEventListener('click', startTimer);
 pauseBtn.addEventListener('click', pauseTimer);
 resetBtn.addEventListener('click', resetTimer);
 

 themeToggle.addEventListener('click', () => {
   const isLight = document.body.classList.contains('light-theme');
   if (isLight) {
     document.body.classList.remove('light-theme');
     document.body.classList.add('dark-theme');
     themeToggle.textContent = 'Thème Clair';
   } else {
     document.body.classList.remove('dark-theme');
     document.body.classList.add('light-theme');
     themeToggle.textContent = 'Thème Sombre';
   }
 });
 

 updateTimerDisplay();