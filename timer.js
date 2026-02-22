const getStart = document.querySelector("#one")
const getStop = document.querySelector("#two")
const getReset = document.querySelector("#three")
const getParagraph = document.querySelector("p")
const startingtime = 25;
let time = startingtime*60;
let minutes;
let interval =null;
const runThis =()=>{
  minutes = Math.floor(time/60);
  let seconds = time%60;
  getParagraph.textContent=`${String(minutes).padStart(2,'0')}:`+`${String(seconds).padStart(2,'0')}`
  time--; 
}
getStart.addEventListener("click",()=>{
  if(interval !==null){
    return;
  }
  interval = setInterval(()=>{
    if(time===0){
      clearInterval(interval);
      time=startingtime*60;
      runThis()

    } else{

   runThis()}
  

  },1000)
  
  }

  )
  getStop.addEventListener("click",()=>{
    clearInterval(interval);
    interval=null;
  })
  getReset.addEventListener("click",()=>{
    clearInterval(interval);
    time=startingtime*60;
    runThis()
     interval=null;


  })









