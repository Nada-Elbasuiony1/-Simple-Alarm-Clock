const hoursSelect = document.getElementById("hours");
const minutesSelect = document.getElementById("minutes");
const ampmSelect = document.getElementById("ampm");
const clock = document.getElementById("clock");
const setBtn = document.getElementById("btn-set");
const alarmSound = document.getElementById("alarm-sound");
const img = document.querySelector("img")


// ===== State =====
let alarmInMinutes = null;
let alarmActive = false;

// ===== Fill Options =====
function fillOptions() {
  for (let i = 1; i <= 12; i++) {
    hoursSelect.innerHTML += `<option value="${i}">${i}</option>`;
  }

  for (let i = 0; i < 60; i++) {
    minutesSelect.innerHTML += `<option value="${i}">${i}</option>`;
  }
}
fillOptions();

// ===== Clock Update =====
setInterval(() => {
  const now = new Date();

  const currentTimeString = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hour12: true,
  });

  clock.textContent = currentTimeString;

  const currentHour = now.getHours(); // 0 - 23
  const currentMinute = now.getMinutes();

  const currentInMinutes = currentHour * 60 + currentMinute;

  if (alarmActive && currentInMinutes === alarmInMinutes) {
    alarmSound.loop =true;
   alarmSound.play();
   img.style.animation= " myanimation 1s infinite";
  }

}, 1000);

// set alarm or clear
setBtn.addEventListener("click",()=>{
// set
    if(!alarmActive){
// validition
       if (!hoursSelect.value || !minutesSelect.value || !ampmSelect.value) {
     alert("Please, select a valid time to set Alarm!");
       return;
     }
    alarmInMinutes =getTime();
    alarmActive = true;
    setBtn.textContent = "Clear Alarm";
    hoursSelect.disabled = true;
    minutesSelect.disabled = true;
    ampmSelect.disabled = true;

    }else{
// clear
   alarmActive = false;
   alarmInMinutes = null;
    alarmSound.pause();        
    alarmSound.currentTime = 0; // The sound works from the beginning.
    img.style.animation = "none"; 
    setBtn.textContent = "Set Alarm";
    hoursSelect.value="";
    minutesSelect.value="";
    hoursSelect.disabled = false;
    minutesSelect.disabled = false;
    ampmSelect.disabled = false;

    
    }
})
// get time selected by user
function getTime(){
    let hour = parseInt(hoursSelect.value);
    let minute = parseInt(minutesSelect.value);
    let specifyTime  = ampmSelect.value;
    let result;
    if(specifyTime =="PM" && hour !== 12){
      hour += 12;
    }
    if (specifyTime === "AM" && hour === 12) {
         hour = 0;
        }

     result = (hour*60 + minute);
    return result;

}
