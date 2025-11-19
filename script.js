const btn = document.querySelector("button");
const progress = document.querySelector("#progress");
const count_percentage = document.querySelector("#count-percentage");
const sucessMessage = document.querySelector("#sample");
const time = 10;
let count = 0;
let sucess_counter = 0;





btn.addEventListener("click", (e) => {
  btn.style.pointerEvents = "none";
  sucessMessage.textContent = `Your downlaod is starting in 5Sec.`;
  sucessMessage.style.display = "block";

  const idSuccessTimer = setInterval(() => {
    if (sucess_counter < 4) {
      sucess_counter++;
      sucessMessage.textContent = `Your downlaod is starting in ${
        5 - sucess_counter
      }Sec.`;
    } else {
      sucessMessage.textContent = "Downloading....";
      sucessMessage.style.color = "#D2DCB6";
      clearInterval(idSuccessTimer);
    }
  }, 1000);

  setTimeout(() => {
    const Timerid = setInterval(() => {
      if (count < 100) {
        count++;
        count_percentage.textContent = count + "%";
        progress.style.width = count + "%";
      } else {
        sucessMessage.textContent = `Your downlaod is Completed ✔`;
        sucessMessage.style.color = `chartreuse`;
        clearInterval(Timerid);
      }
    }, (time * 1000) / 100);
  }, 5000);
});










const cursor = document.querySelector("#cursor")
document.body.addEventListener("mousemove",(e)=>{
  cursor.style.left = (e.x-10)+"px"
  cursor.style.top = (e.y-10)+"px"
})


document.querySelector("#card").addEventListener("mousemove",(e)=>{
  cursor.style.filter = "blur(10px)"
})
document.querySelector("#card").addEventListener("mouseleave",(e)=>{
  cursor.style.filter = "blur(0px)"
})